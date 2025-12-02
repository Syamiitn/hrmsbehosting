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
import { Shift } from '../../../shift/entities/shift.entity';
import { User } from '../../../user/entities/user.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'organization_shift_mapping' })
@Unique('UQ_org_shift', ['organizationId', 'shiftId'])
@Index('IDX_org_shift_orgId', ['organizationId'])
@Index('IDX_org_shift_shiftId', ['shiftId'])
@Index('IDX_org_shift_order', ['order'])
export class OrganizationShiftMapping {
  @PrimaryColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ type: 'uuid' })
  shiftId: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @ManyToOne(() => Shift, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'shiftId' })
  shift: Shift;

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

