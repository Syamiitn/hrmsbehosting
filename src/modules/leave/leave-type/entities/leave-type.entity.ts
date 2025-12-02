import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import type { EligibilityRule } from '../interfaces/elegibility-rule.interface';
import { generateUuidV7 } from 'src/common/utils/uuid.util';


export interface LeaveTypeCompany {
  organizationId: string;
  name: string;
}

@Entity({ name: 'leave_types' })
@Unique('UQ_leave_type_name', ['name'])
@Unique('UQ_leave_type_code', ['code'])
@Index('IDX_leave_type_isActive', ['isActive'])
export class LeaveType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'varchar', length: 40, nullable: true })
  code?: string | null;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'varchar', nullable: true })
  leaveType?: string | null;

  @Column({ type: 'varchar', nullable: true })
  accrualType?: string | null;

  @Column({ type: 'varchar', nullable: true })
  accrualRate?: string | null;

  // Should be numeric (not string) to store proper leave count
  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  maxDaysPerYear: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  totalLeaves: number;

  @Column({ type: 'boolean', default: false })
  allowHalfDay: boolean;

  @Column({ type: 'boolean', default: false })
  proRataOnJoining: boolean;

  @Column({ type: 'boolean', default: false })
  autoRestOnYearEnd: boolean;

  @Column({ type: 'boolean', default: true })
  enableLeaveBalanceTracking: boolean;

  @Column({ type: 'boolean', default: false })
  carryForward: boolean;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  maxCarryForward: number;

  @Column({ type: 'boolean', default: true })
  requiresApproval: boolean;

  @Column({ type: 'boolean', default: true })
  isPaid: boolean;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'boolean', default: true })
  isGloballyEligible: boolean;

  @Column({ type: 'json', nullable: true })
  eligibilityRule?: EligibilityRule;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  //new changes

  @Column({ type: 'json', nullable: true })
        companies?: LeaveTypeCompany[]; 
}
