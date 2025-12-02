"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("./entities/employee.entity");
const leave_request_entity_1 = require("../../leave/leave-request/entities/leave-request.entity");
const employee_personal_details_entity_1 = require("../employee-personal-details/entities/employee-personal-details.entity");
const employee_util_1 = require("./utils/employee.util");
const event_emitter_1 = require("@nestjs/event-emitter");
let EmployeeService = class EmployeeService {
    employeeRepo;
    leaveRequestRepo;
    personalRepo;
    dataSource;
    eventEmitter;
    constructor(employeeRepo, leaveRequestRepo, personalRepo, dataSource, eventEmitter) {
        this.employeeRepo = employeeRepo;
        this.leaveRequestRepo = leaveRequestRepo;
        this.personalRepo = personalRepo;
        this.dataSource = dataSource;
        this.eventEmitter = eventEmitter;
    }
    async findSequenceNumber(isCustom, sequenceNumber) {
        if (isCustom) {
            if (!sequenceNumber || isNaN(Number(sequenceNumber))) {
                throw new common_1.BadRequestException('sequenceNumber must be a valid number when isCustom is true');
            }
            const exists = await this.employeeRepo
                .createQueryBuilder('e')
                .where('e.sequenceNumber = :sequenceNumber', { sequenceNumber })
                .getExists();
            return exists;
        }
        let latest = await this.employeeRepo
            .createQueryBuilder('e')
            .select('MAX(e.sequenceNumber)', 'max')
            .where('(e.isCustom = false OR e.isCustom IS NULL)')
            .getRawOne();
        let nextSequence = Number(latest?.max) ? Number(latest.max) + 1 : 1;
        let exists = true;
        while (exists) {
            exists = await this.employeeRepo
                .createQueryBuilder('e')
                .where('e.sequenceNumber = :seq', { seq: nextSequence })
                .getExists();
            if (exists)
                nextSequence++;
        }
        return nextSequence;
    }
    async create(createEmployeeDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            (0, employee_util_1.requirePersonalDetails)(createEmployeeDto.personalDetails);
            if (createEmployeeDto.isCustom) {
                const isSequenceExisting = await this.findSequenceNumber(createEmployeeDto.isCustom, createEmployeeDto.sequenceNumber);
                if (isSequenceExisting) {
                    throw new common_1.BadRequestException('Sequence Number already exists');
                }
            }
            else {
                const systemSequence = await this.findSequenceNumber(false);
                if (createEmployeeDto.sequenceNumber !== undefined &&
                    createEmployeeDto.sequenceNumber !== systemSequence) {
                    throw new common_1.BadRequestException('Sequence number must be system generated value');
                }
            }
            const isEmployeeCodeExisting = await this.employeeRepo.findOne({
                where: { employeeCode: createEmployeeDto.employeeCode.trim() },
            });
            if (isEmployeeCodeExisting) {
                throw new common_1.BadRequestException('Employee code already exists');
            }
            const employeeEntity = this.employeeRepo.create((0, employee_util_1.buildEmployeeData)(createEmployeeDto));
            const savedEmployee = await queryRunner.manager.save(employeeEntity);
            const personalEntity = this.personalRepo.create((0, employee_util_1.buildPersonalDetailsData)(savedEmployee.id, createEmployeeDto.personalDetails));
            console.log(personalEntity, 1111111111111111);
            await queryRunner.manager.save(personalEntity);
            await queryRunner.commitTransaction();
            const result = await this.findOne(savedEmployee.id);
            await this.eventEmitter.emit('employee.created', result);
            return result;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            if (error instanceof common_1.BadRequestException)
                throw error;
            throw new common_1.InternalServerErrorException(error.message ?? 'Failed to create employee');
        }
        finally {
            await queryRunner.release();
        }
    }
    async getAll() {
        try {
            return await this.employeeRepo.find();
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(error.message ?? 'Failed to fetch employees');
        }
    }
    async findDashboardData() {
        try {
            const employees = await this.employeeRepo.find();
            const leaveRequest = await this.leaveRequestRepo.find();
            const totalEmployees = employees.length;
            const totalLeaveRequests = leaveRequest.length;
            const activeEmployees = employees.filter((e) => e.isActive).length;
            const inactiveEmployees = employees.filter((e) => !e.isActive).length;
            const completedOnboarding = employees.filter((e) => e.onboardingStatus === 'COMPLETED').length;
            const pendingOnboarding = employees.filter((e) => e.onboardingStatus === 'PENDING').length;
            const latestCompletedOnboarding = await this.employeeRepo
                .createQueryBuilder('employee')
                .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
                .where('employee.onboardingStatus = :status', { status: 'COMPLETED' })
                .orderBy('employee.updatedAt', 'DESC')
                .getOne();
            const latestLeaveRequest = await this.leaveRequestRepo
                .createQueryBuilder('leaveRequest')
                .leftJoinAndSelect('leaveRequest.employee', 'employee')
                .leftJoinAndSelect('employee.personalDetails', 'personalDetails')
                .orderBy('leaveRequest.createdAt', 'DESC')
                .getOne();
            const recentActivities = [
                latestCompletedOnboarding && {
                    ...latestCompletedOnboarding,
                    type: 'onboarding',
                    label: 'New Employee Onboarded',
                },
                latestLeaveRequest && {
                    ...latestLeaveRequest,
                    type: 'leaveRequest',
                    label: 'Leave request submitted',
                },
            ].filter(Boolean);
            return {
                totalEmployees,
                totalLeaveRequests,
                activeEmployees,
                inactiveEmployees,
                completedOnboarding,
                pendingOnboarding,
                recentActivities
            };
        }
        catch (error) {
            throw error;
        }
    }
    async findAll(query, selected) {
        try {
            const page = query.page ?? 1;
            const limit = query.limit ?? 20;
            const skip = (page - 1) * limit;
            const qb = this.employeeRepo
                .createQueryBuilder('employee')
                .skip(skip)
                .take(limit);
            const metadata = this.employeeRepo.metadata;
            const allRelations = metadata.relations.map((rel) => rel.propertyName);
            for (const relation of allRelations) {
                qb.leftJoinAndSelect(`employee.${relation}`, relation);
            }
            if (query.employeeCode)
                qb.andWhere('employee.employeeCode = :employeeCode', {
                    employeeCode: query.employeeCode,
                });
            if (query.status)
                qb.andWhere('employee.status = :status', { status: query.status });
            if (query.department)
                qb.andWhere('jobDetails.departmentId = :department', {
                    department: query.department,
                });
            if (query.manager)
                qb.andWhere('jobDetails.managerId = :manager', {
                    manager: query.manager,
                });
            if (query.role)
                qb.andWhere('jobDetails.role = :role', {
                    role: query.role,
                });
            if (query.gender)
                qb.andWhere('personalDetails.gender = :gender', {
                    gender: query.gender,
                });
            if (typeof query.isActive === 'boolean')
                qb.andWhere('employee.isActive = :active', { active: query.isActive });
            if (query.search) {
                const term = `%${query.search}%`;
                qb.andWhere(new typeorm_2.Brackets((qb2) => {
                    qb2
                        .where('LOWER(employee.employeeCode) LIKE LOWER(:term)', { term })
                        .orWhere('LOWER(employee.employmentType) LIKE LOWER(:term)', {
                        term,
                    })
                        .orWhere('LOWER(personalDetails.firstName) LIKE LOWER(:term)', {
                        term,
                    });
                }));
            }
            const { employee: employeeFields = [], ...joinedFields } = selected;
            if (employeeFields.length) {
                qb.select(employeeFields.map((f) => `employee.${f}`));
            }
            for (const path of Object.keys(joinedFields)) {
                const alias = path.split('.').at(-1);
                qb.addSelect(joinedFields[path].map((f) => `${alias}.${f}`));
            }
            const sortBy = query.sortBy ?? 'createdAt';
            const sortOrder = (query.sortOrder ?? 'DESC').toUpperCase();
            if (sortBy.includes('.')) {
                qb.orderBy(sortBy, sortOrder);
            }
            else {
                qb.orderBy(`employee.${sortBy}`, sortOrder);
            }
            const [data, totalCount] = await qb.getManyAndCount();
            const hasNextPage = page * limit < totalCount;
            return {
                data,
                page,
                limit,
                totalCount,
                hasNextPage,
            };
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        try {
            if (!id) {
                throw new common_1.BadRequestException('Invalid employee ID');
            }
            const employee = await this.employeeRepo.findOne({ where: { id } });
            if (!employee) {
                throw new common_1.NotFoundException(`Employee not found with ID`);
            }
            return employee;
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException(error.message ?? 'Failed to fetch employee');
        }
    }
    async update(id, updateEmployeeDto) {
        try {
            if (!id) {
                throw new common_1.BadRequestException('Invalid employee ID');
            }
            const employee = await this.employeeRepo.findOne({ where: { id } });
            if (!employee) {
                throw new common_1.NotFoundException(`Employee not found with ID`);
            }
            if (updateEmployeeDto.employeeCode &&
                updateEmployeeDto.employeeCode.trim() !== employee.employeeCode) {
                const duplicate = await this.employeeRepo.findOne({
                    where: { employeeCode: updateEmployeeDto.employeeCode.trim() },
                });
                if (duplicate) {
                    throw new common_1.BadRequestException('Employee code already exists');
                }
            }
            const merged = (0, employee_util_1.applyEmployeeUpdates)(employee, updateEmployeeDto);
            await this.employeeRepo.save(merged);
            if (updateEmployeeDto.personalDetails) {
                const personal = await this.personalRepo.findOne({
                    where: { employeeId: id },
                });
                if (personal) {
                    Object.assign(personal, updateEmployeeDto.personalDetails);
                    await this.personalRepo.save(personal);
                }
                else {
                    const createdPersonal = this.personalRepo.create((0, employee_util_1.buildPersonalDetailsData)(id, updateEmployeeDto.personalDetails));
                    await this.personalRepo.save(createdPersonal);
                }
            }
            return this.findOne(id);
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException(error.message ?? 'Failed to update employee');
        }
    }
    async remove(id) {
        try {
            if (!id) {
                throw new common_1.BadRequestException('Invalid employee ID');
            }
            const employee = await this.employeeRepo.findOne({ where: { id } });
            if (!employee) {
                throw new common_1.NotFoundException(`Employee not found with ID`);
            }
            await this.personalRepo.delete({ employeeId: id });
            await this.employeeRepo.delete(id);
            return { message: `Employee with ID ${id} removed successfully` };
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException('Failed to delete employee');
        }
    }
};
exports.EmployeeService = EmployeeService;
exports.EmployeeService = EmployeeService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(1, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(2, (0, typeorm_1.InjectRepository)(employee_personal_details_entity_1.EmployeePersonalDetails)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource,
        event_emitter_1.EventEmitter2])
], EmployeeService);
//# sourceMappingURL=employee.service.js.map