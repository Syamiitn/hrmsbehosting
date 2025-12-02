import { PayrollRunItemService } from './payroll-run-item.service';
import { CreatePayrollRunItemDto } from './dto/create-payroll-run-item.dto';
import { UpdatePayrollRunItemDto } from './dto/update-payroll-run-item.dto';
import { QueryPayrollRunItemDto } from './dto/query-payroll-run-item.dto';
export declare class PayrollRunItemController {
    private readonly service;
    constructor(service: PayrollRunItemService);
    create(dto: CreatePayrollRunItemDto): Promise<any>;
    findAll(query: QueryPayrollRunItemDto): Promise<import("./entities/payroll-run-item.entity").PayrollRunItem[]>;
    findOne(id: string): Promise<import("./entities/payroll-run-item.entity").PayrollRunItem>;
    update(id: string, dto: UpdatePayrollRunItemDto): Promise<import("./entities/payroll-run-item.entity").PayrollRunItem>;
    remove(id: string): Promise<void>;
}
