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

export enum SeparationStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  WITHDRAWN = 'withdrawn',
  FINALIZED = 'finalized',
}
export enum Types{
  VOLUNTARY = 'voluntary',
  INVOLUNTARY = 'involuntary',
  DRAFT='draft'
}

export enum AssetClearanceStatus {
  PENDING = 'pending',
  CLEARED = 'cleared',
  HOLD = 'hold',
  NOT_APPLICABLE = 'not_applicable',
}



@Entity({ name: 'separation' })
@Index('IDX_separation_employeeId', ['employeeId'])
@Index('IDX_separation_managerId', ['managerId'])
@Index('IDX_separation_status', ['status'])
@Index('IDX_separation_reasonId', ['reasonId'])
@Index('IDX_separation_noticePeriodEndDate', ['noticePeriodEndDate'])
export class Separation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  employeeId: string;

  @Column({ type: 'uuid', nullable: true })
  managerId?: string | null;

  @Column({ type: 'date' })
  intendedDate: string; // YYYY-MM-DD

  @Column({ type: 'date' })
  intendedLastWorkingDate: string; // YYYY-MM-DD

  @Column({ type: 'date', nullable: true })
  approvedLastWorkingDate?: string | null;

  @Column({
    type: 'enum',
    enum: SeparationStatus,
    default: SeparationStatus.DRAFT,
  })

  status: SeparationStatus;

  @Column({ type: 'uuid', nullable: true })
  reasonId?: string | null;

  @Column({ type: 'text', nullable: true })
  reasonNote?: string | null;

  @Column({ type: 'int', nullable: true })
  noticePeriodDays?: number | null;

  @Column({ type: 'date', nullable: true })
  noticePeriodStartDate?: string | null;

  @Column({ type: 'date', nullable: true })
  noticePeriodEndDate?: string | null;

  @Column({
    type: 'enum',
    enum: AssetClearanceStatus,
    default: AssetClearanceStatus.PENDING,
  })
  assetStatus: AssetClearanceStatus;

  @Column({ type: 'uuid', nullable: true })
  changedBy?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  changedAt?: Date | null;

  @Column({ type: 'text', nullable: true })
  remarks?: string | null;

  @Column({ type: 'uuid', nullable: true })
  finalizedBy?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  finalizedAt?: Date | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column({ type: 'uuid', nullable: true })
  tenantId?: string | null;

  @Column({ type: 'uuid', nullable: true })
  hrId?: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  //new changes

  @Column({type:'boolean',default: false })
  ManagerApproval:boolean;
  
  @Column({type:'boolean',default: false })
  hrApproval:boolean;
  @Column({
    type: 'enum',
    enum: Types,
    default: Types.DRAFT,
  })

  type: Types;
  @Column({ type: 'text', nullable: true })
  category?: string | null;

  @Column({ type: 'text', nullable: true })
  supportingDetails?: string | null;



  @ManyToOne(() => Employee, (employee) => employee.separations)
employee: Employee;


}
