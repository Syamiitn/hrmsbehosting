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
exports.OverlapResolverService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leave_request_entity_1 = require("../entities/leave-request.entity");
const leave_balance_entity_1 = require("../../leave-balance/entities/leave-balance.entity");
let OverlapResolverService = class OverlapResolverService {
    leaveRepo;
    leaveBalanceRepo;
    dataSource;
    constructor(leaveRepo, leaveBalanceRepo, dataSource) {
        this.leaveRepo = leaveRepo;
        this.leaveBalanceRepo = leaveBalanceRepo;
        this.dataSource = dataSource;
    }
    async findOverlappingRequests(hrId) {
        const qb = this.leaveRepo
            .createQueryBuilder('lr')
            .leftJoin('employees', 'emp', 'emp.id = lr.employeeId')
            .leftJoin('employee_personal_details', 'pd', 'pd.employeeId = emp.id')
            .leftJoin('leave_types', 'lt', 'lt.id = lr.leaveTypeId')
            .leftJoin('leave_balances', 'lb', 'lb.employeeId = lr.employeeId AND lb.leaveTypeId = lr.leaveTypeId')
            .select([
            'lr.id AS id',
            'lr.startDate AS startDate',
            'lr.endDate AS endDate',
            'lr.totalDays AS totalDays',
            'lr.status AS status',
            'lr.reason AS reason',
            'lr.isHalfDay AS isHalfDay',
            'lr.approvedBy AS approvedBy',
            'lr.approvedAt AS approvedAt',
            'lr.isActive AS isActive',
            'lr.createdAt AS createdAt',
            'lr.updatedAt AS updatedAt',
            'lr.managerId AS managerId',
            'lr.hrId AS hrId',
            'lr.isManagerApproval AS isManagerApproval',
            'lr.ishrApproval AS ishrApproval',
            'emp.id AS employeeId',
            'pd.firstName AS firstName',
            'pd.lastName AS lastName',
            'pd.profilePicUrl AS profilePicUrl',
            'lt.id AS leaveTypeId',
            'lt.name AS leaveTypeName',
            'lb.totalDays AS totalDaysBalance',
            'lb.usedDays AS usedDaysBalance',
            'lb.carryForward AS carryforward',
        ])
            .where('lr.status IN (:...statuses)', {
            statuses: [leave_request_entity_1.LeaveRequestStatus.PENDING, leave_request_entity_1.LeaveRequestStatus.APPROVED],
        })
            .andWhere('lr.isActive = :active', { active: true })
            .orderBy('lr.employeeId', 'ASC')
            .addOrderBy('lr.startDate', 'ASC');
        if (hrId)
            qb.andWhere('lr.hrId = :hrId', { hrId });
        const rows = await qb.getRawMany();
        const map = new Map();
        for (let i = 0; i < rows.length; i++) {
            const a = rows[i];
            for (let j = i + 1; j < rows.length; j++) {
                const b = rows[j];
                if (a.employeeId !== b.employeeId)
                    continue;
                const isOverlap = a.startDate <= b.endDate && a.endDate >= b.startDate;
                if (isOverlap) {
                    if (!map.has(a.employeeId))
                        map.set(a.employeeId, []);
                    map.get(a.employeeId).push(a, b);
                }
            }
        }
        return Array.from(map.entries()).map(([employeeId, list]) => {
            const unique = Array.from(new Map(list.map(x => [x.id, x])).values());
            unique.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            const latest = unique[0];
            const formatted = {
                id: latest.id,
                startDate: latest.startDate,
                endDate: latest.endDate,
                totalDays: Number(latest.totalDays),
                status: latest.status,
                reason: latest.reason,
                isHalfDay: latest.isHalfDay,
                approvedBy: latest.approvedBy,
                approvedAt: latest.approvedAt,
                isActive: latest.isActive,
                createdAt: latest.createdAt,
                updatedAt: latest.updatedAt,
                managerId: latest.managerId,
                hrId: latest.hrId,
                isManagerApproval: latest.isManagerApproval,
                ishrApproval: latest.ishrApproval,
                employee: {
                    id: latest.employeeId,
                    firstName: latest.firstName,
                    lastName: latest.lastName,
                    profilePicUrl: latest.profilePicUrl,
                },
                leaveType: {
                    id: latest.leaveTypeId,
                    name: latest.leaveTypeName,
                    totalDays: latest.totalDaysBalance ?? 0,
                    usedDays: latest.usedDaysBalance ?? 0,
                    carryforward: latest.carryforward ?? 0,
                },
            };
            return {
                employeeId,
                request: formatted,
            };
        });
    }
    async findConflicts(original) {
        const conflicts = await this.leaveRepo.find({
            where: {
                employeeId: original.employeeId,
                isActive: true,
                startDate: (0, typeorm_2.LessThanOrEqual)(original.endDate),
                endDate: (0, typeorm_2.MoreThanOrEqual)(original.startDate),
            },
        });
        return conflicts.filter(c => c.id !== original.id);
    }
    buildVisualization(original, conflicts) {
        const allRanges = [];
        allRanges.push({
            startDate: original.startDate,
            endDate: original.endDate,
        });
        for (const c of conflicts) {
            allRanges.push({
                startDate: c.startDate,
                endDate: c.endDate,
            });
        }
        return allRanges;
    }
    buildSegments(days) {
        const segments = [];
        if (!days || days.length === 0)
            return segments;
        const sorted = [...days].sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
        let currentStart = sorted[0].startDate;
        let currentEnd = sorted[0].endDate;
        for (let i = 1; i < sorted.length; i++) {
            const r = sorted[i];
            const nextExpected = new Date(currentEnd);
            nextExpected.setDate(nextExpected.getDate() + 1);
            const nextDate = nextExpected.toISOString().slice(0, 10);
            if (r.startDate === nextDate) {
                currentEnd = r.endDate;
            }
            else {
                segments.push({ startDate: currentStart, endDate: currentEnd });
                currentStart = r.startDate;
                currentEnd = r.endDate;
            }
        }
        if (currentStart && currentEnd)
            segments.push({ startDate: currentStart, endDate: currentEnd });
        return segments;
    }
    previewSplit(original, segments = [], visualization = []) {
        if (!Array.isArray(segments) || segments.length === 0)
            throw new common_1.BadRequestException('Segments required for split');
        const resultSegments = segments.map((seg) => {
            const days = this.calculateDays(seg.start, seg.end);
            return { start: seg.start, end: seg.end, days, hrStep: days > 3 };
        });
        return {
            original: {
                start: original.startDate,
                end: original.endDate,
                days: original.totalDays,
            },
            segments: resultSegments,
            deltas: this.computeSplitDeltas(original, resultSegments),
            payroll: this.computePayrollPeriods(resultSegments),
            warnings: [],
            visualization,
        };
    }
    previewTrim(original, visualization = []) {
        const trimmed = this.calculateTrim(original);
        return {
            original: {
                start: original.startDate,
                end: original.endDate,
                days: original.totalDays,
            },
            segments: [trimmed],
            deltas: this.computeTrimDeltas(original, trimmed),
            payroll: this.computePayrollPeriods([trimmed]),
            warnings: [],
            visualization,
        };
    }
    previewReject(original, visualization = []) {
        return {
            original: {
                start: original.startDate,
                end: original.endDate,
                days: original.totalDays,
            },
            segments: [],
            deltas: {
                credit: [{ type: original.leaveTypeId, days: Number(original.totalDays) }],
                debit: [],
            },
            payroll: [],
            warnings: ['Request will be fully removed'],
            visualization,
        };
    }
    async preview(id) {
        const original = await this.leaveRepo.findOne({ where: { id } });
        if (!original)
            throw new common_1.BadRequestException('Leave request not found');
        const conflicts = await this.findConflicts(original);
        const visualization = this.buildVisualization(original, conflicts);
        return {
            original: {
                start: original.startDate,
                end: original.endDate,
                days: original.totalDays,
            },
            visualization,
            segments: [],
            deltas: null,
            payroll: [],
            warnings: [],
        };
    }
    async apply(id, dto) {
        const original = await this.leaveRepo.findOne({ where: { id } });
        if (!original)
            throw new common_1.BadRequestException('Leave request not found');
        const actionSegments = dto.action === 'split'
            ? Array.isArray(dto.segments) ? dto.segments : []
            : dto.action === 'trim'
                ? [this.calculateTrim(original)]
                : [];
        if (dto.action === 'split' && (!actionSegments || actionSegments.length === 0))
            throw new common_1.BadRequestException('Segments required for split');
        const previewResult = dto.action === 'split'
            ? this.previewSplit(original, actionSegments, [])
            : dto.action === 'trim'
                ? this.previewTrim(original, [])
                : this.previewReject(original, []);
        try {
            await this.dataSource.transaction(async (manager) => {
                const lrRepo = manager.getRepository(leave_request_entity_1.LeaveRequest);
                const lbRepo = manager.getRepository(leave_balance_entity_1.LeaveBalance);
                const txOriginal = await lrRepo.findOne({ where: { id } });
                if (!txOriginal)
                    throw new common_1.BadRequestException('Leave request not found (tx)');
                const leaveBalance = await lbRepo.findOne({
                    where: {
                        employee: { id: txOriginal.employeeId },
                        leaveType: { id: txOriginal.leaveTypeId },
                    },
                });
                if (!leaveBalance)
                    throw new common_1.BadRequestException('Leave balance not found for this employee & leave type');
                const origDays = Number(txOriginal.totalDays ?? 0);
                if (txOriginal.status === leave_request_entity_1.LeaveRequestStatus.APPROVED && origDays > 0) {
                    leaveBalance.usedDays = Math.max(0, Number(leaveBalance.usedDays ?? 0) - origDays);
                    await lbRepo.save(leaveBalance);
                }
                txOriginal.status = leave_request_entity_1.LeaveRequestStatus.CANCELED;
                txOriginal.isActive = false;
                await lrRepo.save(txOriginal);
                if (dto.action === 'reject')
                    return;
                for (const seg of actionSegments) {
                    if (!seg || !seg.start || !seg.end)
                        throw new common_1.BadRequestException('Invalid segment');
                    const days = this.calculateDays(seg.start, seg.end);
                    const child = lrRepo.create({
                        employeeId: txOriginal.employeeId,
                        leaveTypeId: txOriginal.leaveTypeId,
                        startDate: seg.start,
                        endDate: seg.end,
                        totalDays: days.toFixed(2),
                        status: leave_request_entity_1.LeaveRequestStatus.PENDING,
                        reason: txOriginal.reason,
                        isHalfDay: false,
                        isActive: true,
                        managerId: txOriginal.managerId ?? null,
                        hrId: txOriginal.hrId ?? null,
                        isManagerApproval: txOriginal.isManagerApproval,
                        ishrApproval: txOriginal.ishrApproval,
                        approvedAt: null,
                        approvedBy: null,
                    });
                    await lrRepo.save(child);
                    leaveBalance.usedDays = Number(leaveBalance.usedDays ?? 0) + days;
                    await lbRepo.save(leaveBalance);
                }
            });
            return { success: true, result: previewResult };
        }
        catch (err) {
            console.error('Failed to apply overlap resolution', err);
            throw new common_1.InternalServerErrorException('Failed to apply overlap resolution');
        }
    }
    calculateDays(start, end) {
        const s = new Date(start);
        const e = new Date(end);
        const diff = (e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24);
        return Math.floor(diff) + 1;
    }
    calculateTrim(original) {
        const days = this.calculateDays(original.startDate, original.endDate);
        return { start: original.startDate, end: original.endDate, days, hrStep: days > 3 };
    }
    computeSplitDeltas(original, segments) {
        const originalDays = Number(original.totalDays);
        const newDays = segments.reduce((sum, s) => sum + (s.days || 0), 0);
        return {
            credit: [{ type: original.leaveTypeId, days: originalDays }],
            debit: [{ type: original.leaveTypeId, days: newDays }],
        };
    }
    computeTrimDeltas(original, trimmed) {
        const originalDays = Number(original.totalDays);
        const trimmedDays = trimmed.days ?? 0;
        return {
            credit: [{ type: original.leaveTypeId, days: originalDays }],
            debit: [{ type: original.leaveTypeId, days: trimmedDays }],
        };
    }
    computePayrollPeriods(segments) {
        const periods = new Set();
        for (const seg of segments) {
            let d = new Date(seg.start);
            const end = new Date(seg.end);
            while (d <= end) {
                periods.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
                d.setDate(d.getDate() + 1);
            }
        }
        return Array.from(periods);
    }
};
exports.OverlapResolverService = OverlapResolverService;
exports.OverlapResolverService = OverlapResolverService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leave_request_entity_1.LeaveRequest)),
    __param(1, (0, typeorm_1.InjectRepository)(leave_balance_entity_1.LeaveBalance)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.DataSource])
], OverlapResolverService);
//# sourceMappingURL=overlap-resolver.service.js.map