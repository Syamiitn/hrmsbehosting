import { Repository } from 'typeorm';
import { EmployeeBankAccount } from './entities/employee-bank-account.entity';
import { CreateEmployeeBankAccountDto } from './dto/create-employee-bank-account.dto';
import { UpdateEmployeeBankAccountDto } from './dto/update-employee-bank-account.dto';
import { QueryEmployeeBankAccountDto } from './dto/query-employee-bank-account.dto';
export declare class EmployeeBankAccountService {
    private readonly repo;
    constructor(repo: Repository<EmployeeBankAccount>);
    private isDuplicateError;
    create(dto: CreateEmployeeBankAccountDto): Promise<EmployeeBankAccount>;
    findAll(query?: QueryEmployeeBankAccountDto): Promise<EmployeeBankAccount[]>;
    findOne(id: string): Promise<EmployeeBankAccount>;
    update(id: string, dto: UpdateEmployeeBankAccountDto): Promise<EmployeeBankAccount>;
    remove(id: string): Promise<void>;
}
