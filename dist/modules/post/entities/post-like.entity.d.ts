import { Post } from './post.entity';
export declare class PostLike {
    id: string;
    assignUuid(): void;
    postId: string;
    post?: Post;
    userId: string;
    createdAt: Date;
}
