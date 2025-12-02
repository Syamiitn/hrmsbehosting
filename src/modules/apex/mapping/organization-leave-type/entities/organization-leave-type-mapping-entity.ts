import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Organization } from '../../../organization/entities/organization.entity';
import { LeaveType } from 'src/modules/leave/leave-type/entities/leave-type.entity';
import { User } from '../../../user/entities/user.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'organization_leave_type_mapping' })
@Unique('UQ_org_leave_type', ['organizationId', 'leaveTypeId'])
@Index('IDX_org_leave_type_orgId', ['organizationId'])
@Index('IDX_org_leave_type_leaveTypeId', ['leaveTypeId'])
@Index('IDX_org_leave_type_order', ['order'])
export class OrganizationLeaveTypeMapping {
  @PrimaryColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ type: 'uuid' })
  leaveTypeId: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @ManyToOne(() => LeaveType, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'leaveTypeId' })
  leaveType: LeaveType;


  @Column({ type: 'int', nullable: true })
  order?: number | null;

  @Column({ type: 'json', nullable: true })
  metadata?: Record<string, any>;

  @Column({ type: 'uuid', nullable: true })
  createdByUserId?: string | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdByUserId' })
  createdByUser?: User | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}

