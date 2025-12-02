import { Repository } from 'typeorm';
import { PayrollRunItemBreakup } from './entities/payroll-run-item-breakup.entity';
import { CreatePayrollRunItemBreakupDto } from './dto/create-payroll-run-item-breakup.dto';
import { UpdatePayrollRunItemBreakupDto } from './dto/update-payroll-run-item-breakup.dto';
import { QueryPayrollRunItemBreakupDto } from './dto/query-payroll-run-item-breakup.dto';
export declare class PayrollRunItemBreakupService {
    private readonly repo;
    constructor(repo: Repository<PayrollRunItemBreakup>);
    private isDuplicateError;
    private toFixed2;
    private ensureUnique;
    create(dto: CreatePayrollRunItemBreakupDto): Promise<any>;
    findAll(query?: QueryPayrollRunItemBreakupDto): Promise<PayrollRunItemBreakup[]>;
    findOne(id: string): Promise<PayrollRunItemBreakup>;
    update(id: string, dto: UpdatePayrollRunItemBreakupDto): Promise<PayrollRunItemBreakup>;
    remove(id: string): Promise<void>;
}
