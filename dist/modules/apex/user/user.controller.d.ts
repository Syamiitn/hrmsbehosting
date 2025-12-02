import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { User } from './entities/user.entity';
import { DataSource } from 'typeorm';
export declare class UserController {
    private readonly service;
    private readonly dataSource;
    constructor(service: UserService, dataSource: DataSource);
    create(dto: CreateUserDto): Promise<Omit<User, "passwordHash">>;
    findAll(query: QueryUserDto, fields?: string): Promise<{
        data: Partial<User>[];
        page: number;
        limit: number;
        totalCount: number;
        hasNextPage: boolean;
    }>;
    findOne(id: string): Promise<Partial<User>>;
    update(id: string, dto: UpdateUserDto): Promise<Partial<User>>;
    remove(id: string): Promise<void>;
}
