import { EmployeeSalaryDetailsService } from './employee-salary-details.service';
import { CreateEmployeeSalaryDetailsDto } from './dto/create-employee-salary-details.dto';
import { UpdateEmployeeSalaryDetailsDto } from './dto/update-employee-salary-details.dto';
import { QueryEmployeeSalaryDetailsDto } from './dto/query-employee-salary-details.dto';
export declare class EmployeeSalaryDetailsController {
    private readonly service;
    constructor(service: EmployeeSalaryDetailsService);
    create(dto: CreateEmployeeSalaryDetailsDto): Promise<import("./entities/employee-salary-details.entity").EmployeeSalaryDetails>;
    findAll(query: QueryEmployeeSalaryDetailsDto): Promise<import("./entities/employee-salary-details.entity").EmployeeSalaryDetails[]>;
    findOne(id: string): Promise<import("./entities/employee-salary-details.entity").EmployeeSalaryDetails>;
    update(id: string, dto: UpdateEmployeeSalaryDetailsDto): Promise<import("./entities/employee-salary-details.entity").EmployeeSalaryDetails>;
    remove(id: string): Promise<void>;
}
