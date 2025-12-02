import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';
// Define a clear type for items inside the companies array
export interface DepartmentCompany {
  organizationId: string;
  name: string;
}
@Entity({ name: 'department' })
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 400,unique:true })
  name: string;

  @Column({ type: 'varchar', length: 400 })
  code: string;

  @Column({ length: 255, nullable: true })
  description?: string;

  @Column({ type: 'json', nullable: true })
companies?: DepartmentCompany[]; 


  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
