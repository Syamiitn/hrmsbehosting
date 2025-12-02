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
exports.EmployeeBankAccountService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_bank_account_entity_1 = require("./entities/employee-bank-account.entity");
let EmployeeBankAccountService = class EmployeeBankAccountService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async create(dto) {
        try {
            console.log(dto, 1111111111111111111111111);
            const exists = await this.repo.findOne({
                where: { accountNumber: dto.accountNumber },
            });
            if (exists) {
                throw new common_1.ConflictException('Account number already exists');
            }
            console.log(exists, 2222222222222222222222);
            const entity = this.repo.create({
                employee: { id: dto.employeeId },
                accountHolderName: dto.accountHolderName,
                bankName: dto.bankName,
                branchName: dto.branchName,
                accountNumber: dto.accountNumber,
                accountType: dto.accountType ?? employee_bank_account_entity_1.AccountType.SAVINGS,
                swiftCode: dto.swiftCode,
                ifsc: dto.ifsc,
                isPrimary: dto.isPrimary,
                isActive: dto.isActive,
            });
            console.log(entity, 33333333333333333333);
            const result = await this.repo.save(entity);
            console.log(result, 44444444444444444444);
            return result;
        }
        catch (err) {
            if (this.isDuplicateError(err)) {
                throw new common_1.ConflictException('Duplicate bank account detected');
            }
            if (err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to create employee bank account');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ accountHolderName: (0, typeorm_2.Like)(term) });
                where.push({ accountNumber: (0, typeorm_2.Like)(term) });
                where.push({ bankName: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (query.employeeId)
                baseWhere.employeeId = query.employeeId;
            if (query.bankName)
                baseWhere.bankName = query.bankName;
            if (query.accountType)
                baseWhere.accountType = query.accountType;
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            const options = {
                where: where.length
                    ? where.map((w) => ({ ...w, ...baseWhere }))
                    : baseWhere,
                order: { createdAt: 'DESC' },
            };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to fetch employee bank accounts');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Employee bank account not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err.message;
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to fetch employee bank account');
        }
    }
    async update(id, dto) {
        try {
            const existing = await this.repo.findOne({ where: { id } });
            if (!existing) {
                throw new common_1.NotFoundException('Employee bank account not found');
            }
            const employeeId = dto.employeeId ?? existing.employeeId;
            const accountNumber = dto.accountNumber ?? existing.accountNumber;
            const isChanged = dto.accountNumber || dto.employeeId;
            if (isChanged) {
                const duplicate = await this.repo.findOne({
                    where: { employeeId, accountNumber },
                });
                if (duplicate && duplicate.id !== id) {
                    throw new common_1.ConflictException('Account number already exists for this employee');
                }
            }
            const updated = await this.repo.preload({ id, ...dto });
            if (!updated) {
                throw new common_1.NotFoundException('Employee bank account not found');
            }
            const saved = await this.repo.save(updated);
            return saved;
        }
        catch (err) {
            if (this.isDuplicateError(err)) {
                throw new common_1.ConflictException(err.message ?? 'Duplicate bank account detected');
            }
            if (err instanceof common_1.NotFoundException ||
                err instanceof common_1.ConflictException) {
                throw err;
            }
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to update employee bank account');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Employee bank account not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err.message;
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to delete employee bank account');
        }
    }
};
exports.EmployeeBankAccountService = EmployeeBankAccountService;
exports.EmployeeBankAccountService = EmployeeBankAccountService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_bank_account_entity_1.EmployeeBankAccount)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EmployeeBankAccountService);
//# sourceMappingURL=employee-bank-account.service.js.map