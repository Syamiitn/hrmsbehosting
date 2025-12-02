import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum LeaveRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELED = 'cancelled',
}

@Entity({ name: 'leave_requests' })
@Index('IDX_leave_req_employee', ['employeeId'])
@Index('IDX_leave_req_type', ['leaveTypeId'])
@Index('IDX_leave_req_manager', ['managerId'])
@Index('IDX_leave_req_hr', ['hrId'])
@Index('IDX_leave_req_status', ['status'])
@Index('IDX_leave_req_startDate', ['startDate'])
export class LeaveRequest {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid'})
  employeeId: string;

  @Column({ type: 'uuid'})
  leaveTypeId: string;

  @Column({ type: 'date' })
  startDate: string; // YYYY-MM-DD

  @Column({ type: 'date' })
  endDate: string; // YYYY-MM-DD

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  totalDays: string; // stored as string by TypeORM

  @Column({
    type: 'enum',
    enum: LeaveRequestStatus,
    default: LeaveRequestStatus.PENDING,
  })
  status: LeaveRequestStatus;

  @Column({ type: 'text' })
  reason: string;

  @Column({ type: 'boolean', default: false })
  isHalfDay: boolean;

  @Column({ type: 'uuid', nullable: true })
  approvedBy?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  approvedAt?: Date | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
  @Column({type:'varchar',nullable: true })
managerId?:string;

@Column({type:'varchar',nullable: true })
hrId?:string;

@Column({type:'boolean',default: true })
isManagerApproval:boolean;

@Column({type:'boolean',default: true })
ishrApproval:boolean;

  @ManyToOne(() => Employee, (employee) => employee.leaveRequests)
  employee: Employee;
}
