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
exports.EmployeeJobDetailsService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../employee/entities/employee.entity");
const employee_job_details_entity_1 = require("./entities/employee-job-details.entity");
const user_service_1 = require("../../apex/user/user.service");
const email_service_1 = require("../../../common/services/email.service");
const employee_entity_2 = require("../employee/entities/employee.entity");
let EmployeeJobDetailsService = class EmployeeJobDetailsService {
    userService;
    emailService;
    repo;
    empRepo;
    dataSource;
    constructor(userService, emailService, repo, empRepo, dataSource) {
        this.userService = userService;
        this.emailService = emailService;
        this.repo = repo;
        this.empRepo = empRepo;
        this.dataSource = dataSource;
    }
    toDate(value) {
        if (!value)
            return null;
        return value instanceof Date ? value : new Date(value);
    }
    async ensureEmployeeExists(id) {
        const emp = await this.empRepo.findOne({ where: { id } });
        if (!emp)
            throw new common_1.BadRequestException('employeeId does not exist');
        return emp;
    }
    validateRanges(dto, hireDate) {
        const from = this.toDate(dto.effectiveFrom);
        const to = this.toDate(dto.effectiveTo);
        if (from && to && to < from)
            throw new common_1.BadRequestException('effectiveTo cannot be before effectiveFrom');
        const prob = this.toDate(dto.probationEndDate);
        const conf = this.toDate(dto.confirmationDate);
        if (hireDate) {
            const hire = this.toDate(hireDate);
            if (prob && prob < hire)
                throw new common_1.BadRequestException('probationEndDate cannot be before hireDate');
            if (conf && conf < hire)
                throw new common_1.BadRequestException('confirmationDate cannot be before hireDate');
        }
        if (prob && conf && conf < prob) {
        }
    }
    validateContacts(dto) {
        const phonePattern = /^[+0-9()\-\s]*$/;
        const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (dto.workPhone && !phonePattern.test(dto.workPhone))
            throw new common_1.BadRequestException('Invalid workPhone');
        if (dto.workEmail && !emailPattern.test(dto.workEmail))
            throw new common_1.BadRequestException('Invalid workEmail');
    }
    secureRandomIndex(max) {
        if (max <= 0)
            return 0;
        const threshold = 256 - (256 % max);
        let byte;
        do {
            byte = (0, crypto_1.randomBytes)(1)[0];
        } while (byte >= threshold);
        return byte % max;
    }
    generateSecurePassword(length = 16) {
        const minLength = Math.max(length, 12);
        const categories = [
            'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            'abcdefghijklmnopqrstuvwxyz',
            '0123456789',
            '!@#$%^&*()-_=+[]{}<>?',
        ];
        const allChars = categories.join('');
        const passwordChars = categories.map((chars) => chars[this.secureRandomIndex(chars.length)]);
        const remainingLength = minLength - passwordChars.length;
        for (let i = 0; i < remainingLength; i++) {
            passwordChars.push(allChars[this.secureRandomIndex(allChars.length)]);
        }
        for (let i = passwordChars.length - 1; i > 0; i--) {
            const j = this.secureRandomIndex(i + 1);
            [passwordChars[i], passwordChars[j]] = [
                passwordChars[j],
                passwordChars[i],
            ];
        }
        return passwordChars.join('');
    }
    async create(dto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const emp = await this.ensureEmployeeExists(dto.employeeId);
            const exists = await this.repo.findOne({
                where: {
                    employee: { id: dto.employeeId },
                    isActive: true,
                },
            });
            if (exists) {
                throw new common_1.ConflictException('Job details already exist for this employee');
            }
            if (dto.workEmail) {
                const duplicate = await this.repo.findOne({
                    where: {
                        workEmail: dto.workEmail,
                        isActive: true
                    },
                });
                if (duplicate) {
                    throw new common_1.ConflictException('Work email already in use');
                }
            }
            this.validateRanges(dto, emp.hireDate);
            this.validateContacts(dto);
            const entity = this.repo.create({
                ...dto,
                employee: { id: dto.employeeId },
            });
            const saved = await queryRunner.manager.save(entity);
            await queryRunner.commitTransaction();
            const userDtoObj = {
                email: saved.workEmail,
                phone: saved.workPhone,
                role: saved.role,
                password: 'password',
                twoFactorEnabled: true,
                twoFactorMethod: 'all',
                isActive: true,
                employeeId: dto.employeeId,
            };
            const details = {
                employeeName: emp.personalDetails.displayName || '',
                employeeCode: emp.employeeCode || '',
                jobTitle: saved.jobTitle || '',
                department: saved.department || '',
                joiningDate: emp.hireDate || '',
                reportingManager: saved.manager || '',
                temporaryPassword: userDtoObj.password || '',
            };
            const to = saved.workEmail || '';
            const results = await Promise.allSettled([
                this.userService.create(userDtoObj),
                this.emailService.sendOnboardingSuccess(to, details),
            ]);
            results.forEach((result, index) => {
                const label = index === 0 ? 'User creation' : 'Email sending';
                if (result.status === 'fulfilled') {
                    console.log(`${label} succeeded`);
                }
                else {
                    console.error(`${label} failed: ${result.reason}`);
                }
            });
            const emailStatus = results[1];
            if (emailStatus.status === 'fulfilled') {
                await this.empRepo
                    .createQueryBuilder('employee')
                    .update(employee_entity_1.Employee)
                    .set({ onboardingStatus: employee_entity_2.OnboardingStatus.COMPLETED })
                    .where("id = :id", { id: dto.employeeId })
                    .execute();
                console.log('Employee onboarding updated to COMPLETED');
            }
            return saved;
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async findAll(query) {
        try {
            const base = { employee: { id: '' } };
            if (query.employeeId)
                base.employee.id = query.employeeId;
            if (query.departmentId)
                base.departmentId = query.departmentId;
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = { where: base, order: { [orderBy]: orderDir } };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            console.log(options, 'from employee job details service.');
            return await this.repo.find(options);
        }
        catch {
            throw new common_1.InternalServerErrorException('Failed to fetch job details');
        }
    }
    async findManagersByDepartmentId(departmentId) {
        if (!departmentId || !departmentId.trim())
            throw new common_1.BadRequestException('departmentId is required');
        try {
            return await this.repo.find({
                where: {
                    departmentId: departmentId.trim(),
                    role: employee_job_details_entity_1.UserRole.MANAGER,
                    isActive: true,
                },
                relations: ['employee', 'employee.personalDetails'],
                order: { createdAt: 'DESC' },
            });
        }
        catch (err) {
            throw err;
        }
    }
    async findOne(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Job details not found');
        return entity;
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Job details not found');
            const emp = await this.ensureEmployeeExists(dto.employeeId ?? current.employeeId);
            if (dto.workEmail) {
                const duplicate = await this.repo.findOne({
                    where: {
                        workEmail: dto.workEmail,
                        employeeId: (0, typeorm_2.Not)(dto.employeeId ?? current.employeeId),
                        isActive: true
                    },
                });
                if (duplicate) {
                    throw new common_1.ConflictException('Work email already in use by another employee');
                }
            }
            this.validateRanges(dto, emp.hireDate);
            this.validateContacts(dto);
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated)
                throw new common_1.NotFoundException('Job details not found');
            if (current.role !== updated.role) {
                console.log('Role has changed from', current.role, 'to', updated.role);
                this.userService.updateUserRoleByEmployeeId(updated.employeeId, updated.role).catch((err) => {
                    console.error('Failed to update user role:', err);
                    throw err;
                });
            }
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update job details');
        }
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Job details not found');
    }
};
exports.EmployeeJobDetailsService = EmployeeJobDetailsService;
exports.EmployeeJobDetailsService = EmployeeJobDetailsService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(employee_job_details_entity_1.EmployeeJobDetails)),
    __param(3, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __metadata("design:paramtypes", [user_service_1.UserService,
        email_service_1.EmailService,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], EmployeeJobDetailsService);
//# sourceMappingURL=employee-job-details.service.js.map