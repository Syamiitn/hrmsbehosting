import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum AssignmentStatus {
  ACTIVE = 'active',
  RETURNED = 'returned',
  OVERDUE = 'overdue',
  LOST = 'lost',
  DAMAGED = 'damaged',
}

@Entity({ name: 'asset_assignments' })
@Index('IDX_asset_assignment_assetId', ['assetId'])
@Index('IDX_asset_assignment_employeeId', ['employeeId'])
export class AssetAssignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid'})
  assetId: string;

  @Column({ type: 'uuid'})
  employeeId: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  assignedAt: Date;

  @Column({ type: 'date', nullable: true })
  dueDate?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  returnedAt?: Date | null;

  @Column({
    type: 'enum',
    enum: AssignmentStatus,
    default: AssignmentStatus.ACTIVE,
  })
  status: AssignmentStatus;

  @Column({ type: 'varchar', length: 120, nullable: true })
  conditionOnAssign?: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  conditionOnReturn?: string | null;

  @Column({ type: 'text', nullable: true })
  notes?: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
