import { Repository } from 'typeorm';
import { Employee } from '../employee/entities/employee.entity';
import { EmployeePersonalDetails } from './entities/employee-personal-details.entity';
import { CreateEmployeePersonalDetailsDto } from './dto/create-employee-personal-details.dto';
import { UpdateEmployeePersonalDetailsDto } from './dto/update-employee-personal-details.dto';
import { QueryEmployeePersonalDetailsDto } from './dto/query-employee-personal-details.dto';
export declare class EmployeePersonalDetailsService {
    private readonly repo;
    private readonly empRepo;
    constructor(repo: Repository<EmployeePersonalDetails>, empRepo: Repository<Employee>);
    private ensureEmployeeExists;
    private normalizeStringArray;
    private validate;
    create(dto: CreateEmployeePersonalDetailsDto): Promise<EmployeePersonalDetails>;
    findAll(query: QueryEmployeePersonalDetailsDto): Promise<EmployeePersonalDetails[]>;
    findOne(id: string): Promise<EmployeePersonalDetails>;
    update(id: string, dto: UpdateEmployeePersonalDetailsDto): Promise<EmployeePersonalDetails>;
    remove(id: string): Promise<void>;
}
