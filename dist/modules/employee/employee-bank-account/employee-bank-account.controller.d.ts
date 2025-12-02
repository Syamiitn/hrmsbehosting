import { EmployeeBankAccountService } from './employee-bank-account.service';
import { CreateEmployeeBankAccountDto } from './dto/create-employee-bank-account.dto';
import { UpdateEmployeeBankAccountDto } from './dto/update-employee-bank-account.dto';
import { QueryEmployeeBankAccountDto } from './dto/query-employee-bank-account.dto';
export declare class EmployeeBankAccountController {
    private readonly service;
    constructor(service: EmployeeBankAccountService);
    create(dto: CreateEmployeeBankAccountDto): Promise<import("./entities/employee-bank-account.entity").EmployeeBankAccount>;
    findAll(query: QueryEmployeeBankAccountDto): Promise<import("./entities/employee-bank-account.entity").EmployeeBankAccount[]>;
    findOne(id: string): Promise<import("./entities/employee-bank-account.entity").EmployeeBankAccount>;
    update(id: string, dto: UpdateEmployeeBankAccountDto): Promise<import("./entities/employee-bank-account.entity").EmployeeBankAccount>;
    remove(id: string): Promise<void>;
}
