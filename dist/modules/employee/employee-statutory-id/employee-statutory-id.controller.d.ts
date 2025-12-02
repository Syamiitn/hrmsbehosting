import { EmployeeStatutoryIdService } from './employee-statutory-id.service';
import { CreateEmployeeStatutoryIdDto } from './dto/create-employee-statutory-id.dto';
import { UpdateEmployeeStatutoryIdDto } from './dto/update-employee-statutory-id.dto';
import { QueryEmployeeStatutoryIdDto } from './dto/query-employee-statutory-id.dto';
export declare class EmployeeStatutoryIdController {
    private readonly service;
    constructor(service: EmployeeStatutoryIdService);
    create(dto: CreateEmployeeStatutoryIdDto): Promise<any>;
    findAll(query: QueryEmployeeStatutoryIdDto): Promise<import("./entities/employee-statutory-id.entity").EmployeeStatutoryId[]>;
    findOne(id: string): Promise<import("./entities/employee-statutory-id.entity").EmployeeStatutoryId>;
    update(id: string, dto: UpdateEmployeeStatutoryIdDto): Promise<import("./entities/employee-statutory-id.entity").EmployeeStatutoryId>;
    remove(id: string): Promise<void>;
}
