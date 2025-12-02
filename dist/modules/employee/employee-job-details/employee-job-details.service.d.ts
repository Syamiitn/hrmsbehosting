import { DataSource, Repository } from 'typeorm';
import { Employee } from '../employee/entities/employee.entity';
import { EmployeeJobDetails } from './entities/employee-job-details.entity';
import { CreateEmployeeJobDetailsDto } from './dto/create-employee-job-details.dto';
import { UpdateEmployeeJobDetailsDto } from './dto/update-employee-job-details.dto';
import { QueryEmployeeJobDetailsDto } from './dto/query-employee-job-details.dto';
import { UserService } from 'src/modules/apex/user/user.service';
import { EmailService } from 'src/common/services/email.service';
export declare class EmployeeJobDetailsService {
    private readonly userService;
    private readonly emailService;
    private readonly repo;
    private readonly empRepo;
    private readonly dataSource;
    constructor(userService: UserService, emailService: EmailService, repo: Repository<EmployeeJobDetails>, empRepo: Repository<Employee>, dataSource: DataSource);
    private toDate;
    private ensureEmployeeExists;
    private validateRanges;
    private validateContacts;
    private secureRandomIndex;
    private generateSecurePassword;
    create(dto: CreateEmployeeJobDetailsDto): Promise<EmployeeJobDetails>;
    findAll(query: QueryEmployeeJobDetailsDto): Promise<EmployeeJobDetails[]>;
    findManagersByDepartmentId(departmentId: string): Promise<EmployeeJobDetails[]>;
    findOne(id: string): Promise<EmployeeJobDetails>;
    update(id: string, dto: UpdateEmployeeJobDetailsDto): Promise<EmployeeJobDetails>;
    remove(id: string): Promise<void>;
}
