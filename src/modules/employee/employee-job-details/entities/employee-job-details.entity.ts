import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { Employee } from '../../employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYEE = 'employee',
  USER = 'user',
  HR = 'hr',
}

@Entity({ name: 'employee_job_details' })
@Index('IDX_emp_job_department', ['departmentId'])
@Index('IDX_emp_job_manager', ['managerId'])
@Index('IDX_emp_job_shift', ['shiftId'])
export class EmployeeJobDetails {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  // @Column({ type: 'uuid' })
  // employeeId: string;

  // New fields
  @Column({ type: 'varchar', length: 80, nullable: true })
  jobType?: string | null; // e.g., Full-Time, Part-Time, Contract, Intern

  @Column({ type: 'uuid', nullable: true })
  legalEntityId?: string | null; // references organization.id in this app (int)

  @Column({ type: 'varchar', length: 80, nullable: true })
  legalEntity?: string | null;

  @Column({
    type: 'enum',
    enum: ['onsite', 'hybrid', 'remote'],
    nullable: true,
  })
  workMode?: 'onsite' | 'hybrid' | 'remote' | null;

  @Column({ type: 'varchar', length: 160, nullable:true})
  workEmail?: string | null;

  @Column({ type: 'varchar', length: 20, nullable:true})
  workPhone?: string | null;

  @Column({ type: 'json', nullable: true })
  workTimings?: Record<string, any> | null; // e.g., { start: '09:00', end: '18:00', tz: 'Asia/Kolkata' }

  @Column({ type: 'text', nullable: true })
  reasonForJobChange?: string | null;

  @Column({ type: 'json', nullable: true })
  otherJobDetails?: Record<string, any> | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  jobTitle?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  jobLevel?: string | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  jobGrade?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  band?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  costCenter?: string | null;

  @Column({ type: 'uuid', nullable: true })
  departmentId?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  department?: string | null;

  @Column({ type: 'uuid', nullable: true })
  managerId?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  manager?: string | null;

  @Column({ type: 'uuid', nullable: true })
  hrId?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  hr?: string | null;

  @Column({ type: 'uuid', nullable: true })
  shiftId?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  shift?: string | null;

  @Column({ type: 'varchar', length: 160, nullable: true })
  workLocation?: string | null;

  @Column({ type: 'date', nullable: true })
  effectiveFrom?: string | null;

  @Column({ type: 'date', nullable: true })
  effectiveTo?: string | null;

  @Column({ type: 'date', nullable: true })
  probationEndDate?: string | null;

  @Column({ type: 'date', nullable: true })
  confirmationDate?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  // @ManyToOne(() => Employee, employee => employee.jobDetails)
  // employee: Employee;
  @ManyToOne(() => Employee, employee => employee.jobDetails)
  @JoinColumn({ name: 'employeeId' })
  employee: Employee;

  @RelationId((job: EmployeeJobDetails) => job.employee)
  employeeId: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @Column({ type: 'uuid', nullable: true })
  roleId: string;
}
