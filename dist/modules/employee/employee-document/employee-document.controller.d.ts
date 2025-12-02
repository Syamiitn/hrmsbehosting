import { EmployeeDocumentService } from './employee-document.service';
import { CreateEmployeeDocumentDto } from './dto/create-employee-document.dto';
import { UpdateEmployeeDocumentDto } from './dto/update-employee-document.dto';
import { QueryEmployeeDocumentDto } from './dto/query-employee-document.dto';
export declare class EmployeeDocumentController {
    private readonly service;
    constructor(service: EmployeeDocumentService);
    create(dto: CreateEmployeeDocumentDto): Promise<import("./entities/employee-document.entity").EmployeeDocument>;
    findAll(query: QueryEmployeeDocumentDto): Promise<import("./entities/employee-document.entity").EmployeeDocument[]>;
    findOne(id: string): Promise<import("./entities/employee-document.entity").EmployeeDocument>;
    update(id: string, dto: UpdateEmployeeDocumentDto): Promise<import("./entities/employee-document.entity").EmployeeDocument>;
    remove(id: string): Promise<void>;
}
