import { EmployeeAddressService } from './employee-address.service';
import { CreateEmployeeAddressDto } from './dto/create-employee-address.dto';
import { UpdateEmployeeAddressDto } from './dto/update-employee-address.dto';
import { QueryEmployeeAddressDto } from './dto/query-employee-address.dto';
export declare class EmployeeAddressController {
    private readonly service;
    constructor(service: EmployeeAddressService);
    create(dto: CreateEmployeeAddressDto): Promise<any>;
    findAll(query: QueryEmployeeAddressDto): Promise<import("./entities/employee-address.entity").EmployeeAddress[]>;
    findOne(id: string): Promise<import("./entities/employee-address.entity").EmployeeAddress>;
    update(id: string, dto: UpdateEmployeeAddressDto): Promise<import("./entities/employee-address.entity").EmployeeAddress>;
    remove(id: string): Promise<void>;
}
