import { PayrollRunItemBreakupService } from './payroll-run-item-breakup.service';
import { CreatePayrollRunItemBreakupDto } from './dto/create-payroll-run-item-breakup.dto';
import { UpdatePayrollRunItemBreakupDto } from './dto/update-payroll-run-item-breakup.dto';
import { QueryPayrollRunItemBreakupDto } from './dto/query-payroll-run-item-breakup.dto';
export declare class PayrollRunItemBreakupController {
    private readonly service;
    constructor(service: PayrollRunItemBreakupService);
    create(dto: CreatePayrollRunItemBreakupDto): Promise<any>;
    findAll(query: QueryPayrollRunItemBreakupDto): Promise<import("./entities/payroll-run-item-breakup.entity").PayrollRunItemBreakup[]>;
    findOne(id: string): Promise<import("./entities/payroll-run-item-breakup.entity").PayrollRunItemBreakup>;
    update(id: string, dto: UpdatePayrollRunItemBreakupDto): Promise<import("./entities/payroll-run-item-breakup.entity").PayrollRunItemBreakup>;
    remove(id: string): Promise<void>;
}
