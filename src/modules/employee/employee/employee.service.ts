import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, DataSource, Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { LeaveRequest } from 'src/modules/leave/leave-request/entities/leave-request.entity';
import { EmployeePersonalDetails } from '../employee-personal-details/entities/employee-personal-details.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import{
  applyEmployeeUpdates,
  buildEmployeeData,
  buildPersonalDetailsData,
  requirePersonalDetails,
} from './utils/employee.util';
import { QueryEmployeeDto } from './dto/query-employee.dto';
import { JoinMap } from 'src/common/pipes/field-select.pipe';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,
    @InjectRepository(LeaveRequest)
    private readonly leaveRequestRepo: Repository<LeaveRequest>,
    @InjectRepository(EmployeePersonalDetails)
    private readonly personalRepo: Repository<EmployeePersonalDetails>,
    private readonly dataSource: DataSource,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findSequenceNumber(isCustom: boolean, sequenceNumber?: number): Promise<number | boolean> {
  if (isCustom) {
    if (!sequenceNumber || isNaN(Number(sequenceNumber))) {
      throw new BadRequestException('sequenceNumber must be a valid number when isCustom is true');
    }

    const exists = await this.employeeRepo
      .createQueryBuilder('e')
      .where('e.sequenceNumber = :sequenceNumber', { sequenceNumber })
      .getExists();

    return exists;
  }

  let latest = await this.employeeRepo
    .createQueryBuilder('e')
    .select('MAX(e.sequenceNumber)', 'max')
    .where('(e.isCustom = false OR e.isCustom IS NULL)')
    .getRawOne();

  let nextSequence = Number(latest?.max) ? Number(latest.max) + 1 : 1;

  let exists = true;
  while (exists) {
    exists = await this.employeeRepo
      .createQueryBuilder('e')
      .where('e.sequenceNumber = :seq', { seq: nextSequence })
      .getExists();

    if (exists) nextSequence++; 
  }

  return nextSequence;
}

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    // Create a query runner for managing the transaction
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Validate that personal details are present
      requirePersonalDetails(createEmployeeDto.personalDetails);

      // Check for duplicate sequence number if employee is custom
      if (createEmployeeDto.isCustom) {
        const isSequenceExisting = await this.findSequenceNumber(
          createEmployeeDto.isCustom,
          createEmployeeDto.sequenceNumber,
        );
        if (isSequenceExisting) {
          throw new BadRequestException('Sequence Number already exists');
        }
      } else {
        // Validate system-generated sequence number
        const systemSequence = await this.findSequenceNumber(false);
        if (
          createEmployeeDto.sequenceNumber !== undefined &&
          createEmployeeDto.sequenceNumber !== systemSequence
        ) {
          throw new BadRequestException(
            'Sequence number must be system generated value',
          );
        }
      }

      // Check for duplicate employee code
      const isEmployeeCodeExisting = await this.employeeRepo.findOne({
        where: { employeeCode: createEmployeeDto.employeeCode.trim() },
      });
      if (isEmployeeCodeExisting) {
        throw new BadRequestException('Employee code already exists');
      }

      // Build and save the employee entity
      const employeeEntity = this.employeeRepo.create(
        buildEmployeeData(createEmployeeDto),
      );
      const savedEmployee = await queryRunner.manager.save(employeeEntity);

      // Build and save the personal details entity
      const personalEntity = this.personalRepo.create(
        buildPersonalDetailsData(
          savedEmployee.id,
          createEmployeeDto.personalDetails,
        ),
      );
      console.log(personalEntity,1111111111111111)
      await queryRunner.manager.save(personalEntity);

      // Commit transaction if both saves succeed
      await queryRunner.commitTransaction();

      // Return the full employee record
      const result= await this.findOne(savedEmployee.id);

      // ✅ Emit the event for leaveType.created
      await this.eventEmitter.emit('employee.created', result);

      return result;
    } catch (error) {
      // Rollback transaction on any failure
      await queryRunner.rollbackTransaction();

      // Rethrow known validation errors
      if (error instanceof BadRequestException) throw error;

      // Wrap unknown errors in a generic server exception
      throw new InternalServerErrorException(
        error.message ?? 'Failed to create employee',
      );
    } finally {
      // Always release the query runner
      await queryRunner.release();
    }
  }

  async getAll(): Promise<Employee[]> {
    try {
      return await this.employeeRepo.find();
    } catch (error) {
      throw new InternalServerErrorException(
        error.message ?? 'Failed to fetch employees',
      );
    }
  }
  
  //Dashboard Data
  async findDashboardData() {
    try {
      const employees = await this.employeeRepo.find();
      const leaveRequest=await this.leaveRequestRepo.find();
      const totalEmployees = employees.length;
      const totalLeaveRequests=leaveRequest.length;
      const activeEmployees = employees.filter((e) => e.isActive).length;
      const inactiveEmployees = employees.filter((e) => !e.isActive).length;
      const completedOnboarding = employees.filter(
  (e) => e.onboardingStatus === 'COMPLETED',
).length;
const pendingOnboarding = employees.filter(
  (e) => e.onboardingStatus === 'PENDING',
).length;
//fetch latest onboarding employee
 
  const latestCompletedOnboarding = await this.employeeRepo
  .createQueryBuilder('employee')
  .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
  .where('employee.onboardingStatus = :status', { status: 'COMPLETED' })
  .orderBy('employee.updatedAt', 'DESC')
  .getOne();
  const latestLeaveRequest = await this.leaveRequestRepo
  .createQueryBuilder('leaveRequest')
  .leftJoinAndSelect('leaveRequest.employee', 'employee')
  .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
  .orderBy('leaveRequest.createdAt', 'DESC')
  .getOne();
  // Build recent activities
const recentActivities = [
  latestCompletedOnboarding && {
    ...latestCompletedOnboarding,
    type: 'onboarding',
    label: 'New Employee Onboarded',
  },

  latestLeaveRequest && {
    ...latestLeaveRequest,
    type: 'leaveRequest',
    label: 'Leave request submitted',
  },
].filter(Boolean); 
      return {
        totalEmployees,
        totalLeaveRequests,
        activeEmployees,
        inactiveEmployees,
        completedOnboarding,
        pendingOnboarding,
        recentActivities
      }
    } catch (error) {
     throw error
    }
  }
 

  // async findAll(
  //   query: QueryEmployeeDto,
  //   selected: JoinMap,
  // ): Promise<{
  //   data: Partial<Employee>[];
  //   page: number;
  //   limit: number;
  //   totalCount: number;
  //   hasNextPage: boolean;
  // }> {
  //   try {
  //     const page = query.page ?? 1;
  //     const limit = query.limit ?? 20;
  //     const skip = (page - 1) * limit;

  //     const qb = this.employeeRepo
  //       .createQueryBuilder('employee')
  //       // .orderBy(
  //       //    `user.${query.sortBy ?? 'createdAt'}`,
  //       //   (query.sortOrder ?? 'DESC').toUpperCase() as 'ASC' | 'DESC',
  //       // )
  //       .skip(skip)
  //       .take(limit);

  //     // ✅ Eagerly load all relations
  //     const metadata = this.employeeRepo.metadata;
  //     const allRelations = metadata.relations.map((rel) => rel.propertyName);
  //     for (const relation of allRelations) {
  //       qb.leftJoinAndSelect(`employee.${relation}`, relation);
  //     }

  //     // Filters
  //     if (query.employeeCode)
  //       qb.andWhere('employee.employeeCode = :employeeCode', {
  //         employeeCode: query.employeeCode,
  //       });
  //     if (query.status)
  //       qb.andWhere('employee.status = :status', { status: query.status });
  //     if (query.department)
  //       qb.andWhere('jobDetails.departmentId = :department', {
  //         department: query.department,
  //       });
  //     if (query.manager)
  //       qb.andWhere('jobDetails.managerId = :manager', {
  //         manager: query.manager,
  //       });
  //     if (query.gender)
  //       console.log(query.gender,222222222222222)
  //       qb.andWhere('personalDetails.gender = :gender', {
  //         gender: query.gender,
  //       });
  //     if (typeof query.isActive === 'boolean')
  //       qb.andWhere('employee.isActive = :active', { active: query.isActive });

  //     // Fuzzy search
  //     if (query.search) {
  //       const term = `%${query.search}%`;
  //       console.log(term, 112121212);
  //       qb.andWhere(
  //         new Brackets((qb) => {
  //           qb.where('LOWER(employee.employeeCode) LIKE LOWER(:term)', {
  //             term,
  //           })
  //             .orWhere('LOWER(employee.employmentType) LIKE LOWER(:term)', {
  //               term,
  //             })
  //             .orWhere('LOWER(personalDetails.firstName) LIKE LOWER(:term)', {
  //               term,
  //             });
  //           // .orWhere('LOWER(jobDetails.departmentId) LIKE LOWER(:term)', {
  //           //   term,
  //           // });
  //         }),
  //       );
  //     }

  //     // Apply joins and selects
  //     const { employee: employeeFields = [], ...joinedFields } = selected;
  //     if (employeeFields.length) {
  //       qb.select(employeeFields.map((f) => `employee.${f}`));
  //     }
  //     for (const path of Object.keys(joinedFields)) {
  //       const alias = path.split('.').at(-1)!;
  //       // qb.leftJoin(`employee.${path}`, alias);
  //       qb.addSelect(joinedFields[path].map((f) => `${alias}.${f}`));
  //     }

  //     const [data, totalCount] = await qb.getManyAndCount();
  //     const hasNextPage = page * limit < totalCount;

  //     return {
  //       data,
  //       page,
  //       limit,
  //       totalCount,
  //       hasNextPage,
  //     };
  //   } catch (err) {
  //     throw err;
  //   }
  // }
  async findAll(
  query: QueryEmployeeDto,
  selected: JoinMap,
): Promise<{
  data: Partial<Employee>[];
  page: number;
  limit: number;
  totalCount: number;
  hasNextPage: boolean;
}> {
  try {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const qb = this.employeeRepo
      .createQueryBuilder('employee')
      .skip(skip)
      .take(limit);

    const metadata = this.employeeRepo.metadata;
    const allRelations = metadata.relations.map((rel) => rel.propertyName);

    for (const relation of allRelations) {
      qb.leftJoinAndSelect(`employee.${relation}`, relation);
    }

    if (query.employeeCode)
      qb.andWhere('employee.employeeCode = :employeeCode', {
        employeeCode: query.employeeCode,
      });

    if (query.status)
      qb.andWhere('employee.status = :status', { status: query.status });

    if (query.department)
      qb.andWhere('jobDetails.departmentId = :department', {
        department: query.department,
      });

    if (query.manager)
      qb.andWhere('jobDetails.managerId = :manager', {
        manager: query.manager,
      });

    if (query.role)
      qb.andWhere('jobDetails.role = :role', {
        role: query.role,
      });

    if (query.gender)
      qb.andWhere('personalDetails.gender = :gender', {
        gender: query.gender,
      });

    if (typeof query.isActive === 'boolean')
      qb.andWhere('employee.isActive = :active', { active: query.isActive });

    if (query.search) {
      const term = `%${query.search}%`;
      qb.andWhere(
        new Brackets((qb2) => {
          qb2
            .where('LOWER(employee.employeeCode) LIKE LOWER(:term)', { term })
            .orWhere('LOWER(employee.employmentType) LIKE LOWER(:term)', {
              term,
            })
            .orWhere('LOWER(personalDetails.firstName) LIKE LOWER(:term)', {
              term,
            });
        }),
      );
    }

    const { employee: employeeFields = [], ...joinedFields } = selected;

    if (employeeFields.length) {
      qb.select(employeeFields.map((f) => `employee.${f}`));
    }

    for (const path of Object.keys(joinedFields)) {
      const alias = path.split('.').at(-1)!;
      qb.addSelect(joinedFields[path].map((f) => `${alias}.${f}`));
    }

    const sortBy = query.sortBy ?? 'createdAt';
    const sortOrder = (query.sortOrder ?? 'DESC').toUpperCase() as 'ASC' | 'DESC';

    if (sortBy.includes('.')) {
      qb.orderBy(sortBy, sortOrder);
    } else {
      qb.orderBy(`employee.${sortBy}`, sortOrder);
    }

    const [data, totalCount] = await qb.getManyAndCount();
    const hasNextPage = page * limit < totalCount;

    return {
      data,
      page,
      limit,
      totalCount,
      hasNextPage,
    };
  } catch (err) {
    throw err;
  }
}



  async findOne(id: string): Promise<Employee> {
    try {
      if (!id) {
        throw new BadRequestException('Invalid employee ID');
      }

      const employee = await this.employeeRepo.findOne({ where: { id } });
      if (!employee) {
        throw new NotFoundException(`Employee not found with ID`);
      }

      return employee;
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        error.message ?? 'Failed to fetch employee',
      );
    }
  }

  async update(
    id: string,
    updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    try {
      if (!id) {
        throw new BadRequestException('Invalid employee ID');
      }

      const employee = await this.employeeRepo.findOne({ where: { id } });
      if (!employee) {
        throw new NotFoundException(`Employee not found with ID`);
      }

      if (
        updateEmployeeDto.employeeCode &&
        updateEmployeeDto.employeeCode.trim() !== employee.employeeCode
      ) {
        const duplicate = await this.employeeRepo.findOne({
          where: { employeeCode: updateEmployeeDto.employeeCode.trim() },
        });
        if (duplicate) {
          throw new BadRequestException('Employee code already exists');
        }
      }

      const merged = applyEmployeeUpdates(employee, updateEmployeeDto);
      await this.employeeRepo.save(merged);

      if (updateEmployeeDto.personalDetails) {
        const personal = await this.personalRepo.findOne({
          where: { employeeId: id },
        });
        if (personal) {
          Object.assign(personal, updateEmployeeDto.personalDetails);
          await this.personalRepo.save(personal);
        } else {
          const createdPersonal = this.personalRepo.create(
            buildPersonalDetailsData(id, updateEmployeeDto.personalDetails),
          );
          await this.personalRepo.save(createdPersonal);
        }
      }

      return this.findOne(id);
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        error.message ?? 'Failed to update employee',
      );
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      if (!id) {
        throw new BadRequestException('Invalid employee ID');
      }

      const employee = await this.employeeRepo.findOne({ where: { id } });
      if (!employee) {
        throw new NotFoundException(`Employee not found with ID`);
      }

      await this.personalRepo.delete({ employeeId: id });
      await this.employeeRepo.delete(id);

      return { message: `Employee with ID ${id} removed successfully` };
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete employee');
    }
  }
}
