import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { generateUuidV7 } from 'src/common/utils/uuid.util';

@Entity({ name: 'post_views' })
@Unique('UQ_post_view', ['postId', 'userId'])
@Index('IDX_post_view_postId', ['postId'])
@Index('IDX_post_view_userId', ['userId'])
export class PostView {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @BeforeInsert()
  assignUuid() {
    this.id = generateUuidV7();
  }

  @Column({ type: 'uuid' })
  postId: string;

  @Column({ type: 'uuid' })
  userId: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
