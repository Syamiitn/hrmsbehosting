import { Repository } from 'typeorm';
import { PayrollRunItem } from './entities/payroll-run-item.entity';
import { CreatePayrollRunItemDto } from './dto/create-payroll-run-item.dto';
import { UpdatePayrollRunItemDto } from './dto/update-payroll-run-item.dto';
import { QueryPayrollRunItemDto } from './dto/query-payroll-run-item.dto';
export declare class PayrollRunItemService {
    private readonly repo;
    constructor(repo: Repository<PayrollRunItem>);
    private isDuplicateError;
    private toFixed2;
    private computeAmounts;
    private ensureUnique;
    create(dto: CreatePayrollRunItemDto): Promise<any>;
    findAll(query?: QueryPayrollRunItemDto): Promise<PayrollRunItem[]>;
    findOne(id: string): Promise<PayrollRunItem>;
    update(id: string, dto: UpdatePayrollRunItemDto): Promise<PayrollRunItem>;
    remove(id: string): Promise<void>;
}
