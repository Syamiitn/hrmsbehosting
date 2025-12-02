import { Repository } from 'typeorm';
import { EmployeeAddress } from './entities/employee-address.entity';
import { CreateEmployeeAddressDto } from './dto/create-employee-address.dto';
import { UpdateEmployeeAddressDto } from './dto/update-employee-address.dto';
import { QueryEmployeeAddressDto } from './dto/query-employee-address.dto';
export declare class EmployeeAddressService {
    private readonly repo;
    constructor(repo: Repository<EmployeeAddress>);
    private toDate;
    private validateDates;
    private ensureUniquePrimary;
    create(dto: CreateEmployeeAddressDto): Promise<any>;
    findAll(query?: QueryEmployeeAddressDto): Promise<EmployeeAddress[]>;
    findOne(id: string): Promise<EmployeeAddress>;
    update(id: string, dto: UpdateEmployeeAddressDto): Promise<EmployeeAddress>;
    remove(id: string): Promise<void>;
}
