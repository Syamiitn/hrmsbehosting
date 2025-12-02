import { DataSource, Repository } from 'typeorm';
import { LeaveType } from '../../leave-type/entities/leave-type.entity';
import { LeaveBalance } from '../entities/leave-balance.entity';
import { Employee } from 'src/modules/employee/employee/entities/employee.entity';
export declare class LeaveBalanceListener {
    private readonly leaveTypeRepo;
    private readonly employeeRepo;
    private readonly balanceRepo;
    private readonly dataSource;
    constructor(leaveTypeRepo: Repository<LeaveType>, employeeRepo: Repository<Employee>, balanceRepo: Repository<LeaveBalance>, dataSource: DataSource);
    handleEmployeeCreated(employee: Employee): Promise<void>;
    handleLeaveTypeCreated(leaveType: LeaveType, queryRunner: any): Promise<void>;
}
