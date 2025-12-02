import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { DocumentVersion } from './document-version.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

export enum DocumentStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum StorageProvider {
  LOCAL = 'local',
  S3 = 's3',
}

@Entity({ name: 'documents' })
@Index('IDX_doc_owner', ['ownerUserId'])
@Index('IDX_doc_isActive', ['isActive'])
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 160 })
  title: string;

  @Column({ type: 'varchar', length: 160 })
  docCategory: string;

  @Column({ type: 'varchar', length: 120 })
  mimeType: string;

  @Column({ type: 'bigint' })
  size: string; // store as string for bigints

  @Column({ type: 'uuid', nullable: true })
  ownerUserId?: string | null;

  @Column({
    type: 'enum',
    enum: StorageProvider,
    default: StorageProvider.LOCAL,
  })
  storageProvider: StorageProvider;

  @Column({ type: 'int', default: 1 })
  currentVersion: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToMany(() => DocumentVersion, (v) => v.document)
  versions?: DocumentVersion[];

  @ManyToOne(() => Employee, (employee) => employee.docsDetails)
  @JoinColumn({ name: 'employeeId' })
  employee: Employee;

  @RelationId((docs: Document) => docs.employee)
  employeeId: string;

  @Column({
    type: 'enum',
    enum: DocumentStatus,
    default: DocumentStatus.PENDING,
  })
  status: DocumentStatus;
}
