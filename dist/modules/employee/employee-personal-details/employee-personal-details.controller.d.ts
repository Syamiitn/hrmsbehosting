import { EmployeePersonalDetailsService } from './employee-personal-details.service';
import { CreateEmployeePersonalDetailsDto } from './dto/create-employee-personal-details.dto';
import { UpdateEmployeePersonalDetailsDto } from './dto/update-employee-personal-details.dto';
import { QueryEmployeePersonalDetailsDto } from './dto/query-employee-personal-details.dto';
export declare class EmployeePersonalDetailsController {
    private readonly service;
    constructor(service: EmployeePersonalDetailsService);
    create(dto: CreateEmployeePersonalDetailsDto): Promise<import("./entities/employee-personal-details.entity").EmployeePersonalDetails>;
    findAll(query: QueryEmployeePersonalDetailsDto): Promise<import("./entities/employee-personal-details.entity").EmployeePersonalDetails[]>;
    findOne(id: string): Promise<import("./entities/employee-personal-details.entity").EmployeePersonalDetails>;
    update(id: string, dto: UpdateEmployeePersonalDetailsDto): Promise<import("./entities/employee-personal-details.entity").EmployeePersonalDetails>;
    remove(id: string): Promise<void>;
}
