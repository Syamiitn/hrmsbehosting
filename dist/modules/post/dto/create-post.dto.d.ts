import { PostType } from '../entities/post.entity';
export declare class CreatePostDto {
    title: string;
    content: string;
    type: PostType;
    departmentIds: string[];
}
