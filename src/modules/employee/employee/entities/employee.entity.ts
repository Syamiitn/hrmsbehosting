import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { EmployeePersonalDetails } from '../../employee-personal-details/entities/employee-personal-details.entity';
import { EmployeeJobDetails } from '../../employee-job-details/entities/employee-job-details.entity';
import { EmployeeSalaryDetails } from '../../employee-salary-details/entities/employee-salary-details.entity';
import { EmployeeBankAccount } from '../../employee-bank-account/entities/employee-bank-account.entity';
import { Document } from 'src/modules/documents/entities/document.entity';
import { LeaveRequest } from 'src/modules/leave/leave-request/entities/leave-request.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';
import { LeaveBalance } from 'src/modules/leave/leave-balance/entities/leave-balance.entity';

import { Separation } from 'src/modules/separation/separation/entities/separation.entity';

import { AttendanceTimeEntry } from 'src/modules/attendance/attendance-time-entry/entities/attendance-time-entry.entity';
import { AttendanceDay } from 'src/modules/attendance/attendance-day/entities/attendance-day.entity';
import { AttendanceCorrection } from 'src/modules/attendance/attendance-correction/entities/attendance-correction.entity';


export enum EmployeeStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  TERMINATED = 'terminated',
  ON_LEAVE = 'on_leave',
  PROBATION = 'probation',
  RESIGNED = 'resigned',
}

export enum EmploymentType {
  FULL_TIME = 'full_time',
  PART_TIME = 'part_time',
  CONTRACT = 'contract',
  INTERN = 'intern',
}

export enum OnboardingStatus {
  PENDING = 'PENDING',
  PARTIAL = 'PARTIAL',
  COMPLETED = 'COMPLETED',
}

@Entity({ name: 'employees' })
@Unique('UQ_employee_code', ['employeeCode'])
@Index('IDX_employee_status', ['status'])
@Index('UQ_employee_sequenceNumber', ['sequenceNumber'], { unique: true })
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 40, unique: true })
  employeeCode: string;

  @Column({ type: 'int', unique: true })
  sequenceNumber: number;

  @Column({
    type: 'enum',
    enum: EmploymentType,
    default: EmploymentType.FULL_TIME,
  })
  employmentType: EmploymentType;

  @Column({
    type: 'enum',
    enum: EmployeeStatus,
    default: EmployeeStatus.ACTIVE,
  })
  status: EmployeeStatus;

  @Column({ type: 'date' })
  hireDate: string; // YYYY-MM-DD

  @Column({ type: 'date', nullable: true })
  exitDate: string | null;

  @Column({ type: 'boolean', default: false })
  isCustom: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({
    type: 'enum',
    enum: OnboardingStatus,
    default: OnboardingStatus.PENDING,
  })
  onboardingStatus: OnboardingStatus;

  @Column({ type: 'uuid', nullable: true })
  legalEntityId: string | null;

  @Column({ type: 'uuid', nullable: true })
  bussinessUnitId: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToOne(() => EmployeePersonalDetails, (personal) => personal.employee, {
    cascade: true,
    eager: true,
  })
  personalDetails: EmployeePersonalDetails;

  @OneToMany(() => EmployeeJobDetails,  (job) => job.employee, {
    eager: true,
  })
  jobDetails: EmployeeJobDetails[];

  @OneToMany(() => EmployeeSalaryDetails,  (salary) => salary.employee, {
    eager: true,
  })
  salaryDetails: EmployeeSalaryDetails[];

  @OneToMany(() => EmployeeBankAccount, (bank) => bank.employee, {
    eager: true,
  })
  bankDetails: EmployeeBankAccount[];

  @OneToMany(() => Document, (docs) => docs.employee, {
    eager: true,
  })
  docsDetails: EmployeeSalaryDetails[];

  @OneToMany(() => LeaveRequest, (LeaveRequest) => LeaveRequest.employee,{eager: true})
  leaveRequests: LeaveRequest[];

  @OneToMany(() => Separation, (sep) => sep.employee)
separations: Separation[];

  
   @OneToMany(() => LeaveBalance, (LeaveBalance) => LeaveBalance.employee)
  LeaveBalance: LeaveRequest[];

  // One employee has many attendance entries
  @OneToMany(() => AttendanceTimeEntry, entry => entry.employee)
  attendanceEntries: AttendanceTimeEntry[];

  // One employee has many attendance days
  @OneToMany(() => AttendanceDay, entry => entry.employee)
  attendanceDays: AttendanceDay[];

  // One employee has many attendance days
  @OneToMany(() => AttendanceCorrection, entry => entry.employee)
  attendanceCorrections: AttendanceCorrection[];

  
}
