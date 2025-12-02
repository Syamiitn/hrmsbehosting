import { Post } from './post.entity';
export declare class PostComment {
    id: string;
    assignUuid(): void;
    postId: string;
    post?: Post;
    userId: string;
    content: string;
    isActive: boolean;
    createdAt: Date;
}
