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
exports.LeaveBalanceListener = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_type_entity_1 = require("../../leave-type/entities/leave-type.entity");
const leave_balance_entity_1 = require("../entities/leave-balance.entity");
const employee_entity_1 = require("../../../employee/employee/entities/employee.entity");
const event_emitter_1 = require("@nestjs/event-emitter");
let LeaveBalanceListener = class LeaveBalanceListener {
    leaveTypeRepo;
    employeeRepo;
    balanceRepo;
    dataSource;
    constructor(leaveTypeRepo, employeeRepo, balanceRepo, dataSource) {
        this.leaveTypeRepo = leaveTypeRepo;
        this.employeeRepo = employeeRepo;
        this.balanceRepo = balanceRepo;
        this.dataSource = dataSource;
    }
    async handleEmployeeCreated(employee) {
        const leaveTypes = await this.leaveTypeRepo.find();
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            for (const type of leaveTypes) {
                const balance = queryRunner.manager.create(leave_balance_entity_1.LeaveBalance, {
                    employee,
                    leaveType: type,
                    totalDays: Number(type.maxDaysPerYear) || 0,
                    usedDays: 0,
                });
                await queryRunner.manager.save(balance);
            }
            await queryRunner.commitTransaction();
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async handleLeaveTypeCreated(leaveType, queryRunner) {
        try {
            const manager = queryRunner?.manager;
            const { isGloballyEligible, eligibilityRule } = leaveType;
            const rule = eligibilityRule;
            const qb = this.employeeRepo.createQueryBuilder('employee');
            const metadata = this.employeeRepo.metadata;
            const allRelations = metadata.relations.map((rel) => rel.propertyName);
            for (const relation of allRelations) {
                qb.leftJoinAndSelect(`employee.${relation}`, relation);
            }
            if (!isGloballyEligible) {
                if (!rule?.gender &&
                    !rule?.time &&
                    !rule?.department) {
                    throw new Error('Eligibility rule must contain at least one filter (gender, time, department).');
                }
                const filters = [];
                if (rule.gender) {
                    filters.push({
                        condition: 'personalDetails.gender = :gender',
                        params: { gender: rule.gender },
                    });
                }
                if (rule.time) {
                    filters.push({
                        condition: 'personalDetails.time = :time',
                        params: { time: rule.time },
                    });
                }
                if (rule.department) {
                    filters.push({
                        condition: 'jobDetails.department = :department',
                        params: { department: rule.department },
                    });
                }
                for (const { condition, params } of filters) {
                    qb.andWhere(condition, params);
                }
            }
            const [employees] = await qb.getManyAndCount();
            for (const employee of employees) {
                const balance = manager.create(leave_balance_entity_1.LeaveBalance, {
                    employee,
                    leaveType,
                    totalDays: Number(leaveType.maxDaysPerYear) || 0,
                    usedDays: 0,
                });
                await manager.save(balance);
            }
        }
        catch (err) {
            throw err;
        }
    }
};
exports.LeaveBalanceListener = LeaveBalanceListener;
__decorate([
    (0, event_emitter_1.OnEvent)('employee.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [employee_entity_1.Employee]),
    __metadata("design:returntype", Promise)
], LeaveBalanceListener.prototype, "handleEmployeeCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)('leaveType.created'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [leave_type_entity_1.LeaveType, Object]),
    __metadata("design:returntype", Promise)
], LeaveBalanceListener.prototype, "handleLeaveTypeCreated", null);
exports.LeaveBalanceListener = LeaveBalanceListener = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leave_type_entity_1.LeaveType)),
    __param(1, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(2, (0, typeorm_1.InjectRepository)(leave_balance_entity_1.LeaveBalance)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], LeaveBalanceListener);
//# sourceMappingURL=leave-balance.listener.js.map