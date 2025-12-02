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
exports.LeaveTypeService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_type_entity_1 = require("./entities/leave-type.entity");
const event_emitter_1 = require("@nestjs/event-emitter");
const leave_balance_listener_1 = require("../leave-balance/listeners/leave-balance.listener");
const transaction_util_1 = require("../../../common/utils/transaction.util");
const organization_leave_type_mapping_service_1 = require("../../apex/mapping/organization-leave-type/organization-leave-type-mapping.service");
let LeaveTypeService = class LeaveTypeService {
    OrganizationLeaveTypeMapping;
    repo;
    eventEmitter;
    dataSource;
    leaveBalanceListener;
    constructor(OrganizationLeaveTypeMapping, repo, eventEmitter, dataSource, leaveBalanceListener) {
        this.OrganizationLeaveTypeMapping = OrganizationLeaveTypeMapping;
        this.repo = repo;
        this.eventEmitter = eventEmitter;
        this.dataSource = dataSource;
        this.leaveBalanceListener = leaveBalanceListener;
    }
    isDuplicateError(err) {
        return err?.code === 'ER_DUP_ENTRY' || err?.code === '23505';
    }
    async ensureUniqueFields(dto, excludeId) {
        if (dto.name) {
            const existing = await this.repo.findOne({ where: { name: dto.name } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Leave type name already exists');
            }
        }
        if (dto.code) {
            const existing = await this.repo.findOne({ where: { code: dto.code } });
            if (existing && existing.id !== excludeId) {
                throw new common_1.ConflictException('Leave type code already exists');
            }
        }
    }
    async create(dto) {
        try {
            return (0, transaction_util_1.runWithTransaction)(this.dataSource, async (queryRunner) => {
                try {
                    await this.ensureUniqueFields({ name: dto.name, code: dto.code });
                    const entity = this.repo.create({
                        ...dto,
                        eligibilityRule: dto.eligibilityRule ?? {},
                        maxDaysPerYear: Number(dto.maxDaysPerYear) || 0,
                        maxCarryForward: Number(dto.maxCarryForward) || 0,
                        totalLeaves: Number(dto.totalLeaves) || 0,
                    });
                    const saved = await queryRunner.manager.save(entity);
                    const companies = dto.companies || [];
                    if (companies.length > 0) {
                        const entries = companies
                            .filter((c) => !!c.organizationId)
                            .map((company) => ({
                            organizationId: company.organizationId,
                            leaveTypeId: saved.id,
                        }));
                        await this.OrganizationLeaveTypeMapping.bulkUpsert({ entries }, queryRunner.manager);
                    }
                    await this.leaveBalanceListener.handleLeaveTypeCreated(saved, queryRunner);
                    return saved;
                }
                catch (err) {
                    console.error('❌ Inner Transaction Error:', err?.message);
                    console.error('❌ Full Inner Error:', err);
                    throw err;
                }
            });
        }
        catch (err) {
            console.error('❌ Outer Catch Error:', err?.message);
            console.error('❌ Full Outer Error:', err);
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave type detected');
            throw new common_1.InternalServerErrorException('Failed to create leave type');
        }
    }
    async findAll(query = {}) {
        try {
            const where = [];
            if (query.search) {
                const term = `%${query.search}%`;
                where.push({ name: (0, typeorm_2.Like)(term) });
                where.push({ code: (0, typeorm_2.Like)(term) });
                where.push({ description: (0, typeorm_2.Like)(term) });
            }
            const baseWhere = {};
            if (typeof query.isActive === 'boolean')
                baseWhere.isActive = query.isActive;
            if (typeof query.isPaid === 'boolean')
                baseWhere.isPaid = query.isPaid;
            if (typeof query.requiresApproval === 'boolean')
                baseWhere.requiresApproval = query.requiresApproval;
            if (query.minDays !== undefined || query.maxDays !== undefined) {
                const min = query.minDays ?? 0;
                const max = query.maxDays ?? 99999;
                baseWhere.maxDaysPerYear = (0, typeorm_2.Between)(min, max);
            }
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = {
                where: where.length ? where.map((w) => ({ ...w, ...baseWhere })) : baseWhere,
                order: { [orderBy]: orderDir },
            };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch (err) {
            throw new common_1.InternalServerErrorException('Failed to fetch leave types');
        }
    }
    async findOne(id) {
        try {
            const entity = await this.repo.findOne({ where: { id } });
            if (!entity)
                throw new common_1.NotFoundException('Leave type not found');
            return entity;
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to fetch leave type');
        }
    }
    async update(id, dto) {
        try {
            if (dto.name || dto.code) {
                await this.ensureUniqueFields({ name: dto.name, code: dto.code }, id);
            }
            const updated = await this.repo.preload({
                id,
                ...dto,
                maxDaysPerYear: dto.maxDaysPerYear !== undefined ? dto.maxDaysPerYear : undefined,
                maxCarryForward: dto.maxCarryForward !== undefined ? dto.maxCarryForward : undefined,
                totalLeaves: dto.totalLeaves !== undefined ? Number(dto.totalLeaves) : undefined,
            });
            if (!updated)
                throw new common_1.NotFoundException('Leave type not found');
            const leaveType = await this.repo.save(updated);
            const companies = dto.companies || [];
            if (companies.length > 0) {
                const entries = companies
                    .filter((c) => !!c.organizationId)
                    .map((company) => ({
                    organizationId: company.organizationId,
                    leaveTypeId: leaveType.id,
                }));
                await this.OrganizationLeaveTypeMapping.bulkUpsert({ entries });
            }
            return leaveType;
        }
        catch (err) {
            if (this.isDuplicateError(err))
                throw new common_1.ConflictException('Duplicate leave type detected');
            if (err instanceof common_1.NotFoundException || err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update leave type');
        }
    }
    async remove(id) {
        try {
            const result = await this.repo.delete(id);
            if (!result.affected)
                throw new common_1.NotFoundException('Leave type not found');
        }
        catch (err) {
            if (err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to delete leave type');
        }
    }
};
exports.LeaveTypeService = LeaveTypeService;
exports.LeaveTypeService = LeaveTypeService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(leave_type_entity_1.LeaveType)),
    __metadata("design:paramtypes", [organization_leave_type_mapping_service_1.OrganizationLeaveTypeMappingService,
        typeorm_2.Repository,
        event_emitter_1.EventEmitter2,
        typeorm_2.DataSource,
        leave_balance_listener_1.LeaveBalanceListener])
], LeaveTypeService);
//# sourceMappingURL=leave-type.service.js.map