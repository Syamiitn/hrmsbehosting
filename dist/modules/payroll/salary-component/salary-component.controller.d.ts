import { SalaryComponentService } from './salary-component.service';
import { CreateSalaryComponentDto } from './dto/create-salary-component.dto';
import { UpdateSalaryComponentDto } from './dto/update-salary-component.dto';
import { QuerySalaryComponentDto } from './dto/query-salary-component.dto';
export declare class SalaryComponentController {
    private readonly service;
    constructor(service: SalaryComponentService);
    create(dto: CreateSalaryComponentDto): Promise<any>;
    findAll(query: QuerySalaryComponentDto): Promise<import("./entities/salary-component.entity").SalaryComponent[]>;
    findOne(id: string): Promise<import("./entities/salary-component.entity").SalaryComponent>;
    update(id: string, dto: UpdateSalaryComponentDto): Promise<import("./entities/salary-component.entity").SalaryComponent>;
    remove(id: string): Promise<void>;
}
