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

export enum TimeEntryType {
  WORK = 'work',
  BREAK = 'break',
  OVERTIME = 'overtime',
}

export enum TimeEntrySource {
  MANUAL = 'manual',
  SYSTEM = 'system',
}

@Entity({ name: 'attendance_time_entries' })
@Index('IDX_time_entry_employee', ['employeeId'])
@Index('IDX_time_entry_date', ['date'])
@Index('IDX_time_entry_type', ['type'])
export class AttendanceTimeEntry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  employeeId: string;

  @Column({ type: 'date' })
  date: string; // YYYY-MM-DD

  @Column({ type: 'time' })
  startTime: string; // HH:MM[:SS]

  @Column({ type: 'time' })
  endTime: string; // HH:MM[:SS]

  @Column({ type: 'int', default: 0 })
  durationMinutes: number;

  @Column({ type: 'enum', enum: TimeEntryType, default: TimeEntryType.WORK })
  type: TimeEntryType;

  @Column({
    type: 'enum',
    enum: TimeEntrySource,
    default: TimeEntrySource.MANUAL,
  })
  source: TimeEntrySource;

  @Column({ type: 'boolean', default: false })
  isApproved: boolean;

  @Column({ type: 'uuid', nullable: true })
  approvedBy?: string | null;

  @Column({ type: 'text', nullable: true })
  notes?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
  //new changes
  @Column({ type: 'varchar', nullable: true })
  deviceId: string;

  @Column({ type: 'varchar', length: 10 })
  status: 'IN' | 'OUT';

  @Column({ type: 'varchar', nullable: true })
  managerId?: string;

  @Column({ type: 'varchar', nullable: true })
  hrId?: string;

  @Column({ type: 'uuid', nullable: true })
  correctionBy?: string | null;

  @Column({ type: 'varchar', nullable: true })
  correctionId: string;

  //Many attendance entries belong to one employee
  @ManyToOne(() => Employee, (employee) => employee.attendanceEntries)
employee: Employee;
}
