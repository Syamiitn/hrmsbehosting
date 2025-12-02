import { Repository } from 'typeorm';
import { EmployeeStatutoryId } from './entities/employee-statutory-id.entity';
import { CreateEmployeeStatutoryIdDto } from './dto/create-employee-statutory-id.dto';
import { UpdateEmployeeStatutoryIdDto } from './dto/update-employee-statutory-id.dto';
import { QueryEmployeeStatutoryIdDto } from './dto/query-employee-statutory-id.dto';
export declare class EmployeeStatutoryIdService {
    private readonly repo;
    constructor(repo: Repository<EmployeeStatutoryId>);
    private isDuplicateError;
    private toDate;
    private validateDates;
    private ensureUnique;
    create(dto: CreateEmployeeStatutoryIdDto): Promise<any>;
    findAll(query?: QueryEmployeeStatutoryIdDto): Promise<EmployeeStatutoryId[]>;
    findOne(id: string): Promise<EmployeeStatutoryId>;
    update(id: string, dto: UpdateEmployeeStatutoryIdDto): Promise<EmployeeStatutoryId>;
    remove(id: string): Promise<void>;
}
