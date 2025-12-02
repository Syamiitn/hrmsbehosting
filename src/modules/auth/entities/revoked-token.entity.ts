import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'revoked_tokens' })
@Index('IDX_revoked_jti', ['jti'], { unique: true })
@Index('IDX_revoked_expiresAt', ['expiresAt'])
export class RevokedToken {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'varchar', length: 255 })
  jti: string;

  @Column({ type: 'uuid'})
  userId: string;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
