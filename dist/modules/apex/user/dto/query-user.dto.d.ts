import { UserRole } from '../entities/user.entity';
export declare class QueryUserDto {
    page?: number;
    limit?: number;
    search?: string;
    role?: UserRole;
    isActive?: boolean;
    isEmailVerified?: boolean;
    sortBy?: 'createdAt' | 'firstName' | 'email';
    sortOrder?: 'ASC' | 'DESC';
    fields?: string;
}
