import { Employee } from '../entities/employee.entity';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';
export declare function requirePersonalDetails(details?: Record<string, any> | null): void;
export declare function buildEmployeeData(dto: CreateEmployeeDto): Partial<Employee>;
export declare function buildPersonalDetailsData(employeeId: string, personalDetails: Record<string, any>): Record<string, any>;
export declare function applyEmployeeUpdates(employee: Employee, dto: UpdateEmployeeDto): Employee;
