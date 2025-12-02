import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  ManyToOne
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';

export enum AttendanceCorrectionType {
  MISSING_IN = 'MISSING_IN',
  MISSING_OUT = 'MISSING_OUT',
  WRONG_TIME = 'WRONG_TIME',
}

export enum AttendanceCorrectionStatus {
  DRAFT = 'DRAFT',
  PENDING='PENDING',
  PENDING_MANAGER = 'PENDING_MANAGER',
  PENDING_HR = 'PENDING_HR',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
}

export enum AttendanceCorrectionStage {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  HR = 'HR',
  NONE = 'NONE',
}

@Entity({ name: 'attendance_corrections' })
@Index('IDX_correction_employee', ['employeeId'])
@Index('IDX_correction_status', ['status'])
@Index('IDX_correction_date', ['date'])
export class AttendanceCorrection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  employeeId: string;

  @Column({ type: 'uuid' })
  submittedByUserId: string;

  @Column({ type: 'date' })
  date: string;

  @Column({
    type: 'enum',
    enum: AttendanceCorrectionType,
    default: AttendanceCorrectionType.WRONG_TIME,
  })
  correctionType: AttendanceCorrectionType;

  @Column({ type: 'time', nullable: true })
  requestedCheckInTime?: string | null;

  @Column({ type: 'time', nullable: true })
  requestedCheckOutTime?: string | null;

  @Column({ type: 'text' })
  reason: string;

  @Column({
    type: 'enum',
    enum: AttendanceCorrectionStatus,
    default: AttendanceCorrectionStatus.PENDING,
  })
  status: AttendanceCorrectionStatus;

  @Column({
    type: 'enum',
    enum: AttendanceCorrectionStage,
    default: AttendanceCorrectionStage.EMPLOYEE,
  })
  currentStage: AttendanceCorrectionStage;

  @Column({ type: 'uuid', nullable: true })
  managerApproverId?: string | null;

  @Column({ type: 'uuid', nullable: true })
  hrApproverId?: string | null;

  @Column({ type: 'uuid', nullable: true })
  currentAssigneeId?: string | null;

  @Column({ type: 'uuid', nullable: true })
  managerReviewerId?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  managerReviewedAt?: Date | null;

  @Column({ type: 'uuid', nullable: true })
  hrReviewerId?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  hrReviewedAt?: Date | null;

  @Column({ type: 'text', nullable: true })
  decisionComment?: string | null;

  @Column({ type: 'text', nullable: true })
  rejectionReason?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  approvedAt?: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  submittedAt?: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  cancelledAt?: Date | null;

  @Column({ type: 'uuid', nullable: true })
  cancelledByUserId?: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @Column({type:'boolean',default: true })
isManagerApproval:boolean;


  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
  
  // Many attendance corrections belong to one employee
    @ManyToOne(() => Employee, (employee) => employee.attendanceCorrections)
  employee: Employee;
}
