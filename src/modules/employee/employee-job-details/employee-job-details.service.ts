import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository ,Not} from 'typeorm';
import { Employee } from '../employee/entities/employee.entity';
import {
  EmployeeJobDetails,
  UserRole as JobUserRole,
} from './entities/employee-job-details.entity';
import { CreateEmployeeJobDetailsDto } from './dto/create-employee-job-details.dto';
import { UpdateEmployeeJobDetailsDto } from './dto/update-employee-job-details.dto';
import { QueryEmployeeJobDetailsDto } from './dto/query-employee-job-details.dto';
import { UserService } from 'src/modules/apex/user/user.service';
import { EmailService } from 'src/common/services/email.service';
import { OnboardingStatus } from '../employee/entities/employee.entity';

@Injectable()
export class EmployeeJobDetailsService {
  constructor(
    private readonly userService: UserService,
    private readonly emailService: EmailService,
    @InjectRepository(EmployeeJobDetails)
    private readonly repo: Repository<EmployeeJobDetails>,
    @InjectRepository(Employee) private readonly empRepo: Repository<Employee>,
    private readonly dataSource: DataSource,
  ) {}

  private toDate(value?: string | Date | null): Date | null {
    if (!value) return null;
    return value instanceof Date ? value : new Date(value);
  }

  private async ensureEmployeeExists(id: string): Promise<Employee> {
    const emp = await this.empRepo.findOne({ where: { id } });
    if (!emp) throw new BadRequestException('employeeId does not exist');
    return emp;
  }

  private validateRanges(
    dto: {
      effectiveFrom?: string;
      effectiveTo?: string;
      probationEndDate?: string;
      confirmationDate?: string;
    },
    hireDate?: string,
  ) {
    const from = this.toDate(dto.effectiveFrom);
    const to = this.toDate(dto.effectiveTo);
    if (from && to && to < from)
      throw new BadRequestException(
        'effectiveTo cannot be before effectiveFrom',
      );
    const prob = this.toDate(dto.probationEndDate);
    const conf = this.toDate(dto.confirmationDate);
    if (hireDate) {
      const hire = this.toDate(hireDate)!;
      if (prob && prob < hire)
        throw new BadRequestException(
          'probationEndDate cannot be before hireDate',
        );
      if (conf && conf < hire)
        throw new BadRequestException(
          'confirmationDate cannot be before hireDate',
        );
    }
    if (prob && conf && conf < prob) {
      // not strictly required but typical
    }
  }

  private validateContacts(dto: { workEmail?: string; workPhone?: string }) {
    const phonePattern = /^[+0-9()\-\s]*$/;
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (dto.workPhone && !phonePattern.test(dto.workPhone))
      throw new BadRequestException('Invalid workPhone');
    if (dto.workEmail && !emailPattern.test(dto.workEmail))
      throw new BadRequestException('Invalid workEmail');
  }

  private secureRandomIndex(max: number): number {
    if (max <= 0) return 0;
    const threshold = 256 - (256 % max);
    let byte: number;
    do {
      byte = randomBytes(1)[0];
    } while (byte >= threshold);
    return byte % max;
  }

  private generateSecurePassword(length = 16): string {
    const minLength = Math.max(length, 12);
    const categories = [
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      'abcdefghijklmnopqrstuvwxyz',
      '0123456789',
      '!@#$%^&*()-_=+[]{}<>?',
    ];
    const allChars = categories.join('');
    const passwordChars = categories.map(
      (chars) => chars[this.secureRandomIndex(chars.length)],
    );

    const remainingLength = minLength - passwordChars.length;
    for (let i = 0; i < remainingLength; i++) {
      passwordChars.push(
        allChars[this.secureRandomIndex(allChars.length)],
      );
    }

    for (let i = passwordChars.length - 1; i > 0; i--) {
      const j = this.secureRandomIndex(i + 1);
      [passwordChars[i], passwordChars[j]] = [
        passwordChars[j],
        passwordChars[i],
      ];
    }

    return passwordChars.join('');
  }

  async create(dto: CreateEmployeeJobDetailsDto): Promise<EmployeeJobDetails> {
    // Create a query runner to manage the transaction
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Step 1: Ensure employee exists
      const emp = await this.ensureEmployeeExists(dto.employeeId);

      // Step 2: Check if active job details already exist
      const exists = await this.repo.findOne({
        where: {
          employee: { id: dto.employeeId },
          isActive: true,
        },
      });
      if (exists) {
        throw new ConflictException(
          'Job details already exist for this employee',
        );
      }
      // Check duplicate work email
    if (dto.workEmail) {
      const duplicate = await this.repo.findOne({
        where: {
          workEmail: dto.workEmail,
          isActive:true
        },
      });

      if (duplicate) {
        throw new ConflictException('Work email already in use');
      }
    }

      // Step 3: Validate date ranges and contact info
      this.validateRanges(dto as any, emp.hireDate);
      this.validateContacts(dto as any);

      // Step 4: Create job details entity
      const entity = this.repo.create({
        ...dto,
        employee: { id: dto.employeeId },
      });

      // Step 5: Save job details inside transaction
      const saved = await queryRunner.manager.save(entity as any);

      // Step 6: Commit transaction after successful save
      await queryRunner.commitTransaction();

      // Step 7: Prepare user account and onboarding email payload
      const userDtoObj: any = {
        email: saved.workEmail,
        phone: saved.workPhone,
        role: saved.role as any,
        // password: this.generateSecurePassword(),
        password: 'password',
        twoFactorEnabled: true,
        twoFactorMethod: 'all',
        isActive: true,
        employeeId: dto.employeeId ,
      };

      const details = {
        employeeName: emp.personalDetails.displayName || '',
        employeeCode: emp.employeeCode || '',
        jobTitle: saved.jobTitle || '',
        department: saved.department || '',
        joiningDate: emp.hireDate || '',
        reportingManager: saved.manager || '',
        temporaryPassword: userDtoObj.password || '',
      };

      const to: string = saved.workEmail || '';

      // Step 8: Trigger external side effects (user creation + email)
      const results = await Promise.allSettled([
        this.userService.create(userDtoObj),
        this.emailService.sendOnboardingSuccess(to, details),
      ]);

      //update employee onboarding status
      


      // Step 9: Log success/failure of side effects
      results.forEach((result, index) => {
        const label = index === 0 ? 'User creation' : 'Email sending';
        if (result.status === 'fulfilled') {
          console.log(`${label} succeeded`);
        } else {
          console.error(`${label} failed: ${result.reason}`);
        }
      });
      const emailStatus = results[1];
      

   if (emailStatus.status === 'fulfilled') {
  await this.empRepo
  .createQueryBuilder('employee')
  .update(Employee)
  .set({ onboardingStatus: OnboardingStatus.COMPLETED })
  .where("id = :id", { id: dto.employeeId })
  .execute();



  console.log('Employee onboarding updated to COMPLETED');
}



      // Step 10: Return saved job details
      return saved;
    } catch (err: any) {
      // Rollback transaction on error
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      // Always release the query runner
      await queryRunner.release();
    }
  }

  async findAll(
    query: QueryEmployeeJobDetailsDto,
  ): Promise<EmployeeJobDetails[]> {
    try {
      const base: any = {employee:{id:''}};
      if (query.employeeId) base.employee.id = query.employeeId;
      if (query.departmentId) base.departmentId = query.departmentId;
      const orderBy = query.sortBy ?? 'createdAt';
      const orderDir: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as any;
      const options: any = { where: base, order: { [orderBy]: orderDir } };
      if (query.page && query.limit) {
        options.skip = (query.page - 1) * query.limit;
        options.take = query.limit;
      }
      console.log(options,'from employee job details service.')
      return await this.repo.find(options);
    } catch {
      throw new InternalServerErrorException('Failed to fetch job details');
    }
  }

  async findManagersByDepartmentId(
    departmentId: string,
  ): Promise<EmployeeJobDetails[]> {
    if (!departmentId || !departmentId.trim())
      throw new BadRequestException('departmentId is required');

    try {
      return await this.repo.find({
        where: {
          departmentId: departmentId.trim(),
          role: JobUserRole.MANAGER,
          isActive: true,
        },
        relations: ['employee', 'employee.personalDetails'],
        order: { createdAt: 'DESC' },
      });
    } catch (err) {
      throw err;
    }
  }

  async findOne(id: string): Promise<EmployeeJobDetails> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Job details not found');
    return entity;
  }

  async update(
    id: string,
    dto: UpdateEmployeeJobDetailsDto,
  ): Promise<EmployeeJobDetails> {
    try {
      const current = await this.repo.findOne({ where: { id } });
      if (!current) throw new NotFoundException('Job details not found');
      const emp = await this.ensureEmployeeExists(
        dto.employeeId ?? current.employeeId,
      );
      // Check duplicate work email (excluding current employee)
    if (dto.workEmail) {
      const duplicate = await this.repo.findOne({
        where: {
          workEmail: dto.workEmail,
          employeeId: Not(dto.employeeId ?? current.employeeId,),
          isActive:true  // <-- EXCLUDE current employee
        },
      });

      if (duplicate) {
        throw new ConflictException('Work email already in use by another employee');
      }
    }
      this.validateRanges(dto as any, emp.hireDate);
      this.validateContacts(dto as any);
      const updated = await this.repo.preload({ id, ...(dto as any) });
      if (!updated) throw new NotFoundException('Job details not found');
      if(current.role !== updated.role){
        console.log('Role has changed from', current.role, 'to', updated.role);
        // Role has changed, handle user role update if necessary
        this.userService.updateUserRoleByEmployeeId(
          updated.employeeId,
          updated.role as any,
        ).catch((err) => {
          console.error('Failed to update user role:', err);
          throw err;
        });
      }
      return await this.repo.save(updated);
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof NotFoundException ||
        err instanceof ConflictException
      )
        throw err;
      throw new InternalServerErrorException('Failed to update job details');
    }
  }

  async remove(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (!result.affected) throw new NotFoundException('Job details not found');
  }
}
