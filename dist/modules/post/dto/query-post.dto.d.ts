import { PostType } from '../entities/post.entity';
export declare class QueryPostDto {
    page?: number;
    limit?: number;
    type?: PostType;
    departmentId?: string;
    sortBy?: 'createdAt';
    sortOrder?: 'ASC' | 'DESC';
}
