import { Repository } from 'typeorm';
import { Employee } from '../employee/entities/employee.entity';
import { EmployeeSalaryDetails } from './entities/employee-salary-details.entity';
import { CreateEmployeeSalaryDetailsDto } from './dto/create-employee-salary-details.dto';
import { UpdateEmployeeSalaryDetailsDto } from './dto/update-employee-salary-details.dto';
import { QueryEmployeeSalaryDetailsDto } from './dto/query-employee-salary-details.dto';
export declare class EmployeeSalaryDetailsService {
    private readonly repo;
    private readonly empRepo;
    constructor(repo: Repository<EmployeeSalaryDetails>, empRepo: Repository<Employee>);
    private toDate;
    private ensureEmployeeExists;
    private validateRange;
    private toFixed2;
    private compute;
    create(dto: CreateEmployeeSalaryDetailsDto): Promise<EmployeeSalaryDetails>;
    findAll(query: QueryEmployeeSalaryDetailsDto): Promise<EmployeeSalaryDetails[]>;
    findOne(id: string): Promise<EmployeeSalaryDetails>;
    update(id: string, dto: UpdateEmployeeSalaryDetailsDto): Promise<EmployeeSalaryDetails>;
    remove(id: string): Promise<void>;
}
