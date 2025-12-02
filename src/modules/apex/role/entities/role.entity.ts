import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'roles' })
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 120, unique: true })
  name: string;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true  })
  attendance: string | null;

  @Column({ type: 'varchar', length: 80,nullable: true })
  exitProcess: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true  })
  globalSettings: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true  })
  onboarding: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  payroll: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  roll: string | null;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
