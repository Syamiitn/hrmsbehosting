import { PostComment } from './post-comment.entity';
import { PostLike } from './post-like.entity';
export declare enum PostType {
    ALERT = "alert",
    NOTIFICATION = "notification",
    ANNOUNCEMENT = "announcement",
    UPDATE = "update"
}
export declare class Post {
    id: string;
    assignUuid(): void;
    title: string;
    content: string;
    type: PostType;
    authorUserId: string;
    mediaUrls?: string[] | null;
    mediaKeys?: string[] | null;
    departmentIds?: string[] | null;
    viewsCount: number;
    likesCount: number;
    commentsCount: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    comments?: PostComment[];
    likes?: PostLike[];
}
