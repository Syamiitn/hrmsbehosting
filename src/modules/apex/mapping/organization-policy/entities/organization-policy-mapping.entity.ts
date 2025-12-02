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
import { Policy } from '../../../policy/entities/policy.entity';
import { User } from '../../../user/entities/user.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'organization_policy_mapping' })
@Unique('UQ_org_policy', ['organizationId', 'policyId'])
@Index('IDX_org_policy_orgId', ['organizationId'])
@Index('IDX_org_policy_policyId', ['policyId'])
@Index('IDX_org_policy_order', ['order'])
export class OrganizationPolicyMapping {
  @PrimaryColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  organizationId: string;

  @Column({ type: 'uuid' })
  policyId: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization: Organization;

  @ManyToOne(() => Policy, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'policyId' })
  policy: Policy;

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

