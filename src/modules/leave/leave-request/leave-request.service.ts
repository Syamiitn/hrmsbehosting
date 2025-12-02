import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets,Between, Like, Repository } from 'typeorm';
import {
  LeaveRequest,
  LeaveRequestStatus,
} from './entities/leave-request.entity';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { QueryLeaveRequestDto } from './dto/query-leave-request.dto';
import { EmployeeJobDetails } from 'src/modules/employee/employee-job-details/entities/employee-job-details.entity';
import { LeaveBalance } from '../leave-balance/entities/leave-balance.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class LeaveRequestService {
  constructor(
    private readonly config: ConfigService,
    @InjectRepository(LeaveRequest)
    private readonly repo: Repository<LeaveRequest>,
    @InjectRepository(EmployeeJobDetails)
    private readonly jobDetailsRepo: Repository<EmployeeJobDetails>,
     @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,
     @InjectRepository(LeaveBalance)
    private readonly leaveBalanceRepo: Repository<LeaveBalance>,
  ) {}

  private toDate(value?: string | Date | null): Date | null {
    if (!value) return null;
    return value instanceof Date ? value : new Date(value);
  }

  private toFixed2(n: number): string {
    if (!Number.isFinite(n)) throw new BadRequestException('Invalid totalDays');
    const v = Math.max(0, Math.round(n * 100) / 100);
    return v.toFixed(2);
  }

  private inclusiveDays(start: Date, end: Date): number {
    const msPerDay = 24 * 60 * 60 * 1000;
    const startUTC = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
    const endUTC = Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate());
    return Math.floor((endUTC - startUTC) / msPerDay) + 1;
  }

  private validateRange(startStr?: string, endStr?: string) {
    const start = this.toDate(startStr);
    const end = this.toDate(endStr);
    if (!start || !end || isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new BadRequestException('Invalid startDate or endDate');
    }
    if (end < start) throw new BadRequestException('endDate cannot be before startDate');
    return { start, end };
  }

  private computeTotalDays(startStr: string, endStr: string, isHalfDay?: boolean, provided?: number): string {
    const { start, end } = this.validateRange(startStr, endStr);
    if (isHalfDay) {
      if (this.inclusiveDays(start, end) !== 1)
        throw new BadRequestException('Half-day leave must have same start & end date');
      if (provided !== undefined && provided > 0.5)
        throw new BadRequestException('Half-day leave cannot exceed 0.5 day');
      return this.toFixed2(0.5);
    }
    const days = this.inclusiveDays(start, end);
    if (provided !== undefined && Math.abs(provided - days) > 0.01)
      throw new BadRequestException('totalDays does not match the date range');
    return this.toFixed2(days);
  }

  private async ensureNoOverlap(
    employeeId: string,
    startDate: string,
    endDate: string,
    status: LeaveRequestStatus,
    excludeId?: string,
  ) {
    if ([LeaveRequestStatus.REJECTED, LeaveRequestStatus.CANCELED].includes(status)) return;

    const qb = this.repo
      .createQueryBuilder('lr')
      .where('lr.employeeId = :employeeId', { employeeId })
      .andWhere('lr.status IN (:...statuses)', {
        statuses: [LeaveRequestStatus.PENDING, LeaveRequestStatus.APPROVED],
      })
      .andWhere('lr.startDate <= :endDate AND lr.endDate >= :startDate', { startDate, endDate });

    if (excludeId) qb.andWhere('lr.id != :excludeId', { excludeId });

    const conflict = await qb.getOne();
    if (conflict) throw new ConflictException('Overlapping leave request exists for this period');
  }

  async create(dto: CreateLeaveRequestDto): Promise<any> {
    try {
      
      const status = dto.status ?? LeaveRequestStatus.PENDING;
      const totalDays = this.computeTotalDays(dto.startDate, dto.endDate, dto.isHalfDay, dto.totalDays);
      // Update manager approval based on totalDays
      const maxLeaves = this.config.get<number>('app.max_leaves', 5);
    if (parseInt(totalDays) > maxLeaves) {
      dto.isManagerApproval = false;
    }
    // Fetch the employee
    const employee = await this.employeeRepo.findOne({
      where: { id: dto.employeeId },
    });

    if (!employee) {
      throw new NotFoundException(`Employee ${dto.employeeId} not found`);
    }
    //Fetch the employee’s leave balance for that leave type
    const leaveBalance = await this.leaveBalanceRepo.findOne({
      where: {
        employee: { id: employee.id },
        leaveType: { id: dto.leaveTypeId },
      },
    });

    if (!leaveBalance) {
      throw new NotFoundException(
        `No leave balance found for employee ${employee.id} and leave type ${dto.leaveTypeId}`,
      );
    }

    //Check for leave limit exceeded
    if (parseFloat(totalDays) > (leaveBalance.totalDays - leaveBalance.usedDays)) {
      throw new BadRequestException('Leave limit exceeded');
    }

       await this.ensureNoOverlap(dto.employeeId, dto.startDate, dto.endDate, status);

      let approvedAt = dto.approvedAt ? this.toDate(dto.approvedAt) : null;
      if (status === LeaveRequestStatus.APPROVED && !approvedAt) approvedAt = new Date();

      const entity = this.repo.create({
        ...dto,
        totalDays,
        status,
        approvedAt: approvedAt ?? null,
      });

      return await this.repo.save(entity);
    } catch (err) {
      if (err instanceof BadRequestException || err instanceof ConflictException) throw err;
      console.log(err)
      throw new InternalServerErrorException('Failed to create leave request');
    }
  }

async findAll(query: QueryLeaveRequestDto): Promise<any[]> {
  try {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const qb = this.repo
      .createQueryBuilder('lr')
      .leftJoin('lr.employee', 'emp')
      .leftJoin('emp.personalDetails', 'pd')
      .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
      .leftJoin('leave_balances', 'lb', 'lb.employeeId = lr.employeeId AND lb.leaveTypeId = lr.leaveTypeId')
      .leftJoin('emp.jobDetails', 'jd')

      .select([
        'lr.id AS id',
        'lr.startDate AS startDate',
        'lr.endDate AS endDate',
        'lr.totalDays AS totalDays',
        'lr.status AS status',
        'lr.reason AS reason',
        'lr.isHalfDay AS isHalfDay',
        'lr.approvedBy AS approvedBy',
        'lr.approvedAt AS approvedAt',
        'lr.isActive AS isActive',
        'lr.createdAt AS createdAt',
        'lr.updatedAt AS updatedAt',
        'lr.managerId AS managerId',
        'lr.hrId AS hrId',
        'lr.isManagerApproval AS isManagerApproval',
        'lr.ishrApproval AS ishrApproval',
        'emp.id AS employeeId',
        'pd.firstName AS firstName',
        'pd.lastName AS lastName',
        'pd.profilePicUrl AS profilePicUrl',
        'lt.name AS leaveTypeName',
        'lt.id AS leaveTypeId',
        "lb.totalDays AS total",
        "lb.usedDays AS usedDays",
        "lb.carryForward AS carryForward",
        "jd.jobTitle AS jobTitle",
      ])
      .skip(skip)
      .limit(limit);

    // Filters
    if (query.employeeId)
      qb.andWhere('emp.id = :employeeId', { employeeId: query.employeeId });
    if (query.leaveTypeId)
      qb.andWhere('lt.id = :leaveTypeId', { leaveTypeId: query.leaveTypeId });
    if (query.managerId)
      qb.andWhere('lr.managerId = :managerId', { managerId: query.managerId });
    if (query.hrId)
      qb.andWhere('lr.hrId = :hrId', { hrId: query.hrId });
    if (query.status)
      qb.andWhere('LOWER(lr.status) = LOWER(:status)', { status: query.status });

    //outdated leave filter
    if (query.outdated === true ) {
        const today = new Date().toISOString().split('T')[0];

        qb.andWhere('lr.status = :pendingStatus', {pendingStatus : 'pending'}).andWhere('lr.endDate < :today', {today});
    }

    if (query.startFrom || query.endTo) {
      const from = query.startFrom ?? '0001-01-01';
      const to = query.endTo ?? '9999-12-31';
      qb.andWhere('lr.startDate BETWEEN :from AND :to', { from, to });
    }
    //search
    if (query.search) {
      const term = `%${query.search.toLowerCase()}%`;
      qb.andWhere(
        '(LOWER(lr.reason) LIKE :term OR LOWER(pd.firstName) LIKE :term OR LOWER(pd.lastName) LIKE :term)',
        { term },
      );
    }

    // Sorting
    const sortBy = query.sortBy ?? 'lr.createdAt';
    const sortOrder = (query.sortOrder ?? 'DESC').toUpperCase() as 'ASC' | 'DESC';
    qb.orderBy(sortBy, sortOrder);

    //results
    const results = await qb.getRawMany();

    //structured array
    return results.map((r) => ({
      id: r.id,
      startDate: r.startDate,
      endDate: r.endDate,
      totalDays: Number(r.totalDays),
      status: r.status,
      reason: r.reason,
      isHalfDay: r.isHalfDay,
      approvedBy: r.approvedBy,
      approvedAt: r.approvedAt,
      isActive: r.isActive,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      managerId:r.managerId,
      hrId:r.hrId,
      isManagerApproval:r.isManagerApproval,
      ishrApproval:r.ishrApproval,
      employee: {
        id:r.employeeId??null,
        firstName: r.firstName ?? null,
        lastName: r.lastName ?? null,
        profilePicUrl: r.profilePicUrl ?? null,
        jobTitle: r.jobTitle ?? null,
      },
      leaveType: {
        name: r.leaveTypeName ?? null,
        id:r.leaveTypeId?? null,
        totalDays:r.total ?? 0,
        usedDays:r.usedDays ?? 0,
        carryforward:r.carryforward??0
      },
    }));
  } catch (err) {
    console.error('SQL error in findAll:', err);
    throw new InternalServerErrorException('Failed to fetch leave requests');
  }
}


  async findOne(id: string): Promise<any> {
    try {
      const qb = this.repo
        .createQueryBuilder('lr')
        .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
        .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
        .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
        .select([
          'lr.id AS id',
          'lr.employeeId AS employeeId',
          'lr.startDate AS startDate',
          'lr.endDate AS endDate',
          'lr.totalDays AS totalDays',
          'lr.status AS status',
          'lr.reason AS reason',
          'lr.isHalfDay AS isHalfDay',
          'lr.approvedBy AS approvedBy',
          'lr.approvedAt AS approvedAt',
          'lr.isActive AS isActive',
          'lr.createdAt AS createdAt',
          'lr.updatedAt AS updatedAt',
          'lt.name AS leaveTypeName',
          'pd.firstName AS firstName',
          'pd.lastName AS lastName',
          'pd.profilePicUrl AS profilePicUrl',
        ])
        .where('lr.id = :id', { id });

      const r = await qb.getRawOne();
      if (!r) throw new NotFoundException('Leave request not found');

      return {
        id: r.id,
        employeeId: r.employeeId,
        startDate: r.startDate,
        endDate: r.endDate,
        totalDays: r.totalDays,
        status: r.status,
        reason: r.reason,
        isHalfDay: r.isHalfDay,
        approvedBy: r.approvedBy,
        approvedAt: r.approvedAt,
        isActive: r.isActive,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
        employee: {
          firstName: r.firstName ?? null,
          lastName: r.lastName ?? null,
          profilePicUrl: r.profilePicUrl ?? null,
        },
        leaveType: {
          name: r.leaveTypeName ?? null,
        },
      };
    } catch (err) {
      console.error('SQL error in findOne:', err);
      throw new InternalServerErrorException('Failed to fetch leave request');
    }
  }

  async update(id: string, dto: UpdateLeaveRequestDto): Promise<LeaveRequest> {
  try {
    //Find current leave with employee relation
    const current = await this.repo.findOne({
      where: { id },
      relations: ['employee'],
    });
    if (!current) throw new NotFoundException('Leave request not found');

    const startDate = dto.startDate ?? current.startDate;
    const endDate = dto.endDate ?? current.endDate;
    const isHalfDay = dto.isHalfDay ?? current.isHalfDay;
    const nextStatus = dto.status ?? current.status;
    const totalDays = this.computeTotalDays(
      startDate,
      endDate,
      isHalfDay,
      dto.totalDays as any,
    );

    // Ensure no overlap
    await this.ensureNoOverlap(current.employeeId, startDate, endDate, nextStatus, id);

    let approvedAt: Date | null | undefined = dto.approvedAt
      ? this.toDate(dto.approvedAt)
      : undefined;
    if (nextStatus === LeaveRequestStatus.APPROVED && !approvedAt)
      approvedAt = current.approvedAt ?? new Date();

    const updated = await this.repo.preload({
      id,
      ...dto,
      startDate,
      endDate,
      isHalfDay,
      status: nextStatus,
      totalDays,
      approvedAt: approvedAt !== undefined ? approvedAt : current.approvedAt,
    });

    if (!updated) throw new NotFoundException('Leave request not found');

    const saved = await this.repo.save(updated);

    //Increment used leave if newly approved
    if (current.status !== LeaveRequestStatus.APPROVED && nextStatus === LeaveRequestStatus.APPROVED) {
      const employee =
        current.employee ??
        (await this.employeeRepo.findOne({ where: { id: current.employeeId } }));

      if (!employee) {
        console.warn(`Employee ${current.employeeId} not found`);
        return saved;
      }

      const leaveBalance = await this.leaveBalanceRepo.findOne({
        where: {
          employee: { id: employee.id },
          leaveType: { id: current.leaveTypeId },
        },
      });

      if (!leaveBalance) {
        console.warn(
          `No leave balance found for employee ${employee.id} and leave type ${current.leaveTypeId}`,
        );
        return saved;
      }

      leaveBalance.usedDays = Number(leaveBalance.usedDays ?? 0) + Number(totalDays);

      await this.leaveBalanceRepo.save(leaveBalance);
      console.log(`Used leave updated for employee ${employee.id}`);
    }

    //Return updated leave
    return saved;
  } catch (err) {
    
      throw err;
    
  }
}

async remove(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Leave request not found');
  }

async findByEmployeeId(employeeId: string) {
    try {
      const qb = this.repo
        .createQueryBuilder('lr')
        .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
        .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
        .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
        .select([
          'lr.id AS id',
          'lr.employeeId AS employeeId',
          'lr.startDate AS startDate',
          'lr.endDate AS endDate',
          'lr.totalDays AS totalDays',
          'lr.status AS status',
          'lr.reason AS reason',
          'lr.isHalfDay AS isHalfDay',
          'lr.approvedBy AS approvedBy',
          'lr.approvedAt AS approvedAt',
          'lr.isActive AS isActive',
          'lr.createdAt AS createdAt',
          'lr.updatedAt AS updatedAt',
          'lt.name AS leaveTypeName',
          'pd.firstName AS firstName',
          'pd.lastName AS lastName',
          'pd.profilePicUrl AS profilePicUrl',
        ])
        .where('lr.employeeId = :employeeId', { employeeId })
        .orderBy('lr.createdAt', 'DESC');

      const results = await qb.getRawMany();

      return results.map((r) => ({
        id: r.id,
        employeeId: r.employeeId,
        startDate: r.startDate,
        endDate: r.endDate,
        totalDays: r.totalDays,
        status: r.status,
        reason: r.reason,
        isHalfDay: r.isHalfDay,
        approvedBy: r.approvedBy,
        approvedAt: r.approvedAt,
        isActive: r.isActive,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
        employee: {
          firstName: r.firstName ?? null,
          lastName: r.lastName ?? null,
          profilePicUrl: r.profilePicUrl ?? null,
        },
        leaveType: {
          name: r.leaveTypeName ?? null,
        },
      }));
    } catch (err) {
      console.error('SQL error in findByEmployeeId:', err);
      throw new InternalServerErrorException('Failed to fetch leave requests');
    }
  }

  async findByManagerId(managerId: string, status?: string) {
    try {
      // Step 1: Get employees under the manager
      const employees = await this.jobDetailsRepo.find({
        where: { managerId },
      });

      const employeeIds = employees.map((e) => e.employeeId).filter(Boolean);
      if (!employeeIds.length) return [];

      // Step 2: Build the query
      const qb = this.repo
        .createQueryBuilder('lr')
        .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
        .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
        .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
        .select([
          'lr.id AS id',
          'lr.employeeId AS employeeId',
          'lr.startDate AS startDate',
          'lr.endDate AS endDate',
          'lr.totalDays AS totalDays',
          'lr.status AS status',
          'lr.reason AS reason',
          'lr.isHalfDay AS isHalfDay',
          'lr.approvedBy AS approvedBy',
          'lr.approvedAt AS approvedAt',
          'lr.isActive AS isActive',
          'lr.createdAt AS createdAt',
          'lr.updatedAt AS updatedAt',
          'lt.name AS leaveTypeName',
          'pd.firstName AS firstName',
          'pd.lastName AS lastName',
          'pd.profilePicUrl AS profilePicUrl',
        ])
        .where('lr.employeeId IN (:...employeeIds)', { employeeIds })
        .orderBy('lr.createdAt', 'DESC');

      // Optional status filter
      if (status) {
        qb.andWhere('LOWER(lr.status) = LOWER(:status)', { status });
      }

      // Step 3: Execute and map
      const results = await qb.getRawMany();

      return results.map((r) => ({
        id: r.id,
        employeeId: r.employeeId,
        startDate: r.startDate,
        endDate: r.endDate,
        totalDays: r.totalDays,
        status: r.status,
        reason: r.reason,
        isHalfDay: r.isHalfDay,
        approvedBy: r.approvedBy,
        approvedAt: r.approvedAt,
        isActive: r.isActive,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
        employee: {
          firstName: r.firstName ?? null,
          lastName: r.lastName ?? null,
          profilePicUrl: r.profilePicUrl ?? null,
        },
        leaveType: {
          name: r.leaveTypeName ?? null,
        },
      }));
    } catch (err) {
      console.error('SQL error in findByManagerId:', err);
      throw new InternalServerErrorException('Failed to fetch manager leave requests');
    }
  }


}
