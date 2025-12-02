import { Repository } from 'typeorm';
import { Department } from './entities/department.entity';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { OrganizationDepartmentMappingService } from '../mapping/organization-department/organization-department-mapping.service';
export declare class DepartmentService {
    private readonly departmentRepo;
    private readonly orgDeptMappingService;
    constructor(departmentRepo: Repository<Department>, orgDeptMappingService: OrganizationDepartmentMappingService);
    create(createDepartmentDto: CreateDepartmentDto): Promise<Department>;
    findAll(): Promise<Department[]>;
    findOne(id: string): Promise<Department>;
    update(id: string, updateDepartmentDto: UpdateDepartmentDto): Promise<Department>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
