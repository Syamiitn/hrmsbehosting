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
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'exit_checklist_master' })
@Unique('UQ_exit_checklist_master_name', ['name'])
@Unique('UQ_exit_checklist_master_code', ['code'])
@Index('IDX_exit_checklist_master_category', ['category'])
@Index('IDX_exit_checklist_master_isActive', ['isActive'])
export class ExitChecklistMaster {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 160 })
  name: string;

  @Column({ type: 'varchar', length: 40, nullable: true, unique: true })
  code?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  category?: string | null;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'boolean', default: false })
  isMandatory: boolean;

  @Column({ type: 'boolean', default: false })
  requiresAssetClearance: boolean;

  @Column({ type: 'boolean', default: false })
  requiresFinanceClearance: boolean;

  @Column({ type: 'boolean', default: false })
  requiresItClearance: boolean;

  @Column({ type: 'boolean', default: false })
  requiresHrInterview: boolean;

  @Column({ type: 'uuid', nullable: true })
  defaultAssigneeId?: string | null;

  @Column({ type: 'int', nullable: true })
  estimatedDays?: number | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
