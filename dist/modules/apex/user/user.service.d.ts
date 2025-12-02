import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { ConfigService } from '@nestjs/config';
import { JoinMap } from 'src/common/pipes/field-select.pipe';
export declare class UserService {
    private readonly repo;
    private readonly config;
    constructor(repo: Repository<User>, config: ConfigService);
    private isDuplicateError;
    private ensureUniqueFields;
    private hashPassword;
    create(dto: CreateUserDto): Promise<Omit<User, 'passwordHash'>>;
    findAll(query: QueryUserDto, selected: JoinMap): Promise<{
        data: Partial<User>[];
        page: number;
        limit: number;
        totalCount: number;
        hasNextPage: boolean;
    }>;
    findOne(id: string): Promise<Partial<User>>;
    update(id: string, dto: UpdateUserDto): Promise<Partial<User>>;
    remove(id: string): Promise<void>;
    updateUserRoleByEmployeeId(employeeId: string, newRole: UserRole): Promise<void>;
}
