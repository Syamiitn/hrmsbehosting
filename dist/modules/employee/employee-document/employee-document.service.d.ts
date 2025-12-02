import { Repository } from 'typeorm';
import { EmployeeDocument } from './entities/employee-document.entity';
import { CreateEmployeeDocumentDto } from './dto/create-employee-document.dto';
import { UpdateEmployeeDocumentDto } from './dto/update-employee-document.dto';
import { QueryEmployeeDocumentDto } from './dto/query-employee-document.dto';
export declare class EmployeeDocumentService {
    private readonly repo;
    constructor(repo: Repository<EmployeeDocument>);
    private isDuplicateError;
    private parseDate;
    private validateDates;
    create(dto: CreateEmployeeDocumentDto): Promise<EmployeeDocument>;
    findAll(query?: QueryEmployeeDocumentDto): Promise<EmployeeDocument[]>;
    findOne(id: string): Promise<EmployeeDocument>;
    update(id: string, dto: UpdateEmployeeDocumentDto): Promise<EmployeeDocument>;
    remove(id: string): Promise<void>;
}
