import { Repository } from 'typeorm';
import { PayrollRun } from './entities/payroll-run.entity';
import { CreatePayrollRunDto } from './dto/create-payroll-run.dto';
import { UpdatePayrollRunDto } from './dto/update-payroll-run.dto';
import { QueryPayrollRunDto } from './dto/query-payroll-run.dto';
export declare class PayrollRunService {
    private readonly repo;
    constructor(repo: Repository<PayrollRun>);
    private isDuplicateError;
    private toDate;
    private ymd;
    private validateDates;
    private ensureUniquePeriod;
    private ensureUniqueCode;
    create(dto: CreatePayrollRunDto): Promise<any>;
    findAll(query?: QueryPayrollRunDto): Promise<PayrollRun[]>;
    findOne(id: string): Promise<PayrollRun>;
    update(id: string, dto: UpdatePayrollRunDto): Promise<PayrollRun>;
    remove(id: string): Promise<void>;
}
