import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
  ManyToOne
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  HALF_DAY = 'half_day',
  LEAVE = 'leave',
  HOLIDAY = 'holiday',
  WFH = 'wfh',
  LATE='late',
  OVERTIME='overtime',
  WEEKEND= 'weekend'
}

@Entity({ name: 'attendance_days' })
@Unique('UQ_attendance_employee_date', ['employeeId', 'date'])
@Index('IDX_attendance_employee', ['employeeId'])
@Index('IDX_attendance_date', ['date'])
@Index('IDX_attendance_status', ['status'])
export class AttendanceDay {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid', })
  employeeId: string;

  @Column({ type: 'date' })
  date: string; // YYYY-MM-DD

  @Column({
    type: 'enum',
    enum: AttendanceStatus,
    default: AttendanceStatus.PRESENT,
  })
  status: AttendanceStatus;

  @Column({ type: 'time', nullable: true })
  checkInTime?: string | null;

  @Column({ type: 'time', nullable: true })
  checkOutTime?: string | null;

  @Column({ type: 'int', default: 0 })
  workedMinutes: number;

  @Column({ type: 'int', default: 0 })
  overtimeMinutes: number;

  @Column({ type: 'int', default: 0 })
  lateMinutes: number;

  @Column({ type: 'int', default: 0 })
  earlyLeaveMinutes: number;

  @Column({ type: 'boolean', default: false })
  isApproved: boolean;

  @Column({ type: 'text', nullable: true })
  approvedBy?: string | null;

  @Column({ type: 'text', nullable: true })
  remarks?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  //new changes

  @Column({ type: 'uuid', nullable: true })
  correctionBy?: string | null;

  @Column()
  correctionId: string;

  @Column({ type: 'varchar', nullable: true })
  managerId?: string;

  @Column({ type: 'varchar', nullable: true })
  hrId?: string;

  // Many attendance days belong to one employee
  @ManyToOne(() => Employee, (employee) => employee.attendanceDays)
employee: Employee;
}
