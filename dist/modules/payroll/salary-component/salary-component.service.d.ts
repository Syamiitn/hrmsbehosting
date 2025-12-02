import { Repository } from 'typeorm';
import { SalaryComponent } from './entities/salary-component.entity';
import { CreateSalaryComponentDto } from './dto/create-salary-component.dto';
import { UpdateSalaryComponentDto } from './dto/update-salary-component.dto';
import { QuerySalaryComponentDto } from './dto/query-salary-component.dto';
export declare class SalaryComponentService {
    private readonly repo;
    constructor(repo: Repository<SalaryComponent>);
    private isDuplicateError;
    private toFixed2;
    private ensureUniqueFields;
    private validateByMethod;
    create(dto: CreateSalaryComponentDto): Promise<any>;
    findAll(query?: QuerySalaryComponentDto): Promise<SalaryComponent[]>;
    findOne(id: string): Promise<SalaryComponent>;
    update(id: string, dto: UpdateSalaryComponentDto): Promise<SalaryComponent>;
    remove(id: string): Promise<void>;
}
