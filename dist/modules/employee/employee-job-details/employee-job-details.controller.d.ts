import { EmployeeJobDetailsService } from './employee-job-details.service';
import { CreateEmployeeJobDetailsDto } from './dto/create-employee-job-details.dto';
import { UpdateEmployeeJobDetailsDto } from './dto/update-employee-job-details.dto';
import { QueryEmployeeJobDetailsDto } from './dto/query-employee-job-details.dto';
export declare class EmployeeJobDetailsController {
    private readonly service;
    constructor(service: EmployeeJobDetailsService);
    create(dto: CreateEmployeeJobDetailsDto): Promise<import("./entities/employee-job-details.entity").EmployeeJobDetails>;
    findAll(query: QueryEmployeeJobDetailsDto): Promise<import("./entities/employee-job-details.entity").EmployeeJobDetails[]>;
    findManagersByDepartment(departmentId: string): Promise<import("./entities/employee-job-details.entity").EmployeeJobDetails[]>;
    findOne(id: string): Promise<import("./entities/employee-job-details.entity").EmployeeJobDetails>;
    update(id: string, dto: UpdateEmployeeJobDetailsDto): Promise<import("./entities/employee-job-details.entity").EmployeeJobDetails>;
    remove(id: string): Promise<void>;
}
