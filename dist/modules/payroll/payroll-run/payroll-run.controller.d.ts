import { PayrollRunService } from './payroll-run.service';
import { CreatePayrollRunDto } from './dto/create-payroll-run.dto';
import { UpdatePayrollRunDto } from './dto/update-payroll-run.dto';
import { QueryPayrollRunDto } from './dto/query-payroll-run.dto';
export declare class PayrollRunController {
    private readonly service;
    constructor(service: PayrollRunService);
    create(dto: CreatePayrollRunDto): Promise<any>;
    findAll(query: QueryPayrollRunDto): Promise<import("./entities/payroll-run.entity").PayrollRun[]>;
    findOne(id: string): Promise<import("./entities/payroll-run.entity").PayrollRun>;
    update(id: string, dto: UpdatePayrollRunDto): Promise<import("./entities/payroll-run.entity").PayrollRun>;
    remove(id: string): Promise<void>;
}
