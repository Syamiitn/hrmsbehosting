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
exports.EmployeeSalaryDetailsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../employee/entities/employee.entity");
const employee_salary_details_entity_1 = require("./entities/employee-salary-details.entity");
let EmployeeSalaryDetailsService = class EmployeeSalaryDetailsService {
    repo;
    empRepo;
    constructor(repo, empRepo) {
        this.repo = repo;
        this.empRepo = empRepo;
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
    validateRange(from, to) {
        const f = this.toDate(from);
        const t = this.toDate(to);
        if (f && t && t < f)
            throw new common_1.BadRequestException('effectiveTo cannot be before effectiveFrom');
    }
    toFixed2(n) {
        const v = Math.max(0, Math.round(n * 100) / 100);
        return v.toFixed(2);
    }
    compute(params) {
        const basic = params.basic ?? 0;
        const hra = params.hra ?? 0;
        const allowances = params.allowances ?? 0;
        const deductions = params.deductions ?? 0;
        const varPct = params.varPct ?? 0;
        const hourly = params.hourlyRate ?? 0;
        const stdHours = params.stdHoursPerWeek ?? 0;
        const monthlyFromHourly = hourly > 0 && stdHours > 0 ? hourly * stdHours * 4.333 : 0;
        const bonusMonthly = (params.bonusAnnual ?? 0) / 12;
        const otherEarnings = params.otherEarnings ?? 0;
        const otherDeductions = params.otherDeductions ?? 0;
        const taxPct = params.taxPct ?? 0;
        const base = basic + monthlyFromHourly;
        const variable = base * (varPct / 100);
        const grossMonthly = base + hra + allowances + variable + bonusMonthly + otherEarnings;
        const taxWithheld = grossMonthly * (taxPct / 100);
        const netMonthly = Math.max(0, grossMonthly - deductions - otherDeductions - taxWithheld);
        const annualCtc = grossMonthly * 12;
        return {
            grossMonthly: this.toFixed2(grossMonthly),
            netMonthly: this.toFixed2(netMonthly),
            annualCtc: this.toFixed2(annualCtc),
        };
    }
    async create(dto) {
        try {
            await this.ensureEmployeeExists(dto.employeeId);
            const exists = await this.repo.findOne({
                where: { employee: { id: dto.employeeId } },
            });
            if (exists)
                throw new common_1.ConflictException('Salary details already exist for this employee');
            this.validateRange(dto.effectiveFrom, dto.effectiveTo);
            const freq = dto.payFrequency ?? employee_salary_details_entity_1.PayFrequency.MONTHLY;
            const hra = dto.hra ?? 0;
            const allowances = dto.allowances ?? 0;
            const deductions = dto.deductions ?? 0;
            const varPct = dto.variablePayPercent ?? 0;
            const comp = this.compute({
                basic: dto.basicPay,
                hra,
                allowances,
                deductions,
                varPct,
                hourlyRate: dto.hourlyRate ?? 0,
                stdHoursPerWeek: dto.standardHoursPerWeek ?? 0,
                bonusAnnual: dto.bonusAnnual ?? 0,
                otherEarnings: dto.otherEarnings ?? 0,
                otherDeductions: dto.otherDeductions ?? 0,
                taxPct: dto.taxWithholdingPercent ?? 0,
                freq,
            });
            const entity = this.repo.create({
                employee: { id: dto.employeeId },
                payFrequency: freq,
                currency: dto.currency ?? 'INR',
                basicPay: this.toFixed2(dto.basicPay),
                hra: this.toFixed2(hra),
                allowances: this.toFixed2(allowances),
                deductions: this.toFixed2(deductions),
                variablePayPercent: this.toFixed2(varPct),
                hourlyRate: this.toFixed2(dto.hourlyRate ?? 0),
                standardHoursPerWeek: this.toFixed2(dto.standardHoursPerWeek ?? 0),
                overtimeRatePercent: this.toFixed2(dto.overtimeRatePercent ?? 0),
                bonusAnnual: this.toFixed2(dto.bonusAnnual ?? 0),
                otherEarnings: this.toFixed2(dto.otherEarnings ?? 0),
                otherDeductions: this.toFixed2(dto.otherDeductions ?? 0),
                taxWithholdingPercent: this.toFixed2(dto.taxWithholdingPercent ?? 0),
                paymentMethod: dto.paymentMethod ?? null,
                bankAccountId: dto.bankAccountId ?? null,
                grossMonthly: comp.grossMonthly,
                netMonthly: comp.netMonthly,
                annualCtc: comp.annualCtc,
                effectiveFrom: dto.effectiveFrom ?? null,
                effectiveTo: dto.effectiveTo ?? null,
                isActive: dto.isActive ?? true,
            });
            const saved = (await this.repo.save(entity));
            return saved;
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.ConflictException)
                throw err;
            throw new common_1.InternalServerErrorException(err.message ?? 'Failed to create salary details');
        }
    }
    async findAll(query) {
        try {
            const base = {};
            if (query.employeeId)
                base.employeeId = query.employeeId;
            if (query.currency)
                base.currency = query.currency;
            if (query.payFrequency)
                base.payFrequency = query.payFrequency;
            const orderBy = query.sortBy ?? 'createdAt';
            const orderDir = (query.sortOrder ?? 'DESC');
            const options = { where: base, order: { [orderBy]: orderDir } };
            if (query.page && query.limit) {
                options.skip = (query.page - 1) * query.limit;
                options.take = query.limit;
            }
            return await this.repo.find(options);
        }
        catch {
            throw new common_1.InternalServerErrorException('Failed to fetch salary details');
        }
    }
    async findOne(id) {
        const entity = await this.repo.findOne({ where: { id } });
        if (!entity)
            throw new common_1.NotFoundException('Salary details not found');
        return entity;
    }
    async update(id, dto) {
        try {
            const current = await this.repo.findOne({ where: { id } });
            if (!current)
                throw new common_1.NotFoundException('Salary details not found');
            const emp = await this.ensureEmployeeExists(dto.employeeId ?? current.employeeId);
            this.validateRange(dto.effectiveFrom ?? current.effectiveFrom ?? undefined, dto.effectiveTo ?? current.effectiveTo ?? undefined);
            const basic = dto.basicPay ?? Number(current.basicPay);
            const hra = dto.hra ?? Number(current.hra);
            const allowances = dto.allowances ?? Number(current.allowances);
            const deductions = dto.deductions ?? Number(current.deductions);
            const varPct = dto.variablePayPercent ?? Number(current.variablePayPercent);
            const hourly = dto.hourlyRate ?? Number(current.hourlyRate);
            const stdHours = dto.standardHoursPerWeek ?? Number(current.standardHoursPerWeek);
            const bonusAnnual = dto.bonusAnnual ?? Number(current.bonusAnnual);
            const otherEarnings = dto.otherEarnings ?? Number(current.otherEarnings);
            const otherDeductions = dto.otherDeductions ?? Number(current.otherDeductions);
            const taxPct = dto.taxWithholdingPercent ?? Number(current.taxWithholdingPercent);
            const freq = dto.payFrequency ?? current.payFrequency;
            const comp = this.compute({
                basic,
                hra,
                allowances,
                deductions,
                varPct,
                hourlyRate: hourly,
                stdHoursPerWeek: stdHours,
                bonusAnnual,
                otherEarnings,
                otherDeductions,
                taxPct,
                freq,
            });
            const updated = await this.repo.preload({
                id,
                ...dto,
                basicPay: this.toFixed2(basic),
                hra: this.toFixed2(hra),
                allowances: this.toFixed2(allowances),
                deductions: this.toFixed2(deductions),
                variablePayPercent: this.toFixed2(varPct),
                hourlyRate: this.toFixed2(hourly),
                standardHoursPerWeek: this.toFixed2(stdHours),
                bonusAnnual: this.toFixed2(bonusAnnual),
                otherEarnings: this.toFixed2(otherEarnings),
                otherDeductions: this.toFixed2(otherDeductions),
                taxWithholdingPercent: this.toFixed2(taxPct),
                grossMonthly: comp.grossMonthly,
                netMonthly: comp.netMonthly,
                annualCtc: comp.annualCtc,
            });
            if (!updated)
                throw new common_1.NotFoundException('Salary details not found');
            return await this.repo.save(updated);
        }
        catch (err) {
            if (err instanceof common_1.BadRequestException ||
                err instanceof common_1.NotFoundException)
                throw err;
            throw new common_1.InternalServerErrorException('Failed to update salary details');
        }
    }
    async remove(id) {
        const result = await this.repo.delete(id);
        if (!result.affected)
            throw new common_1.NotFoundException('Salary details not found');
    }
};
exports.EmployeeSalaryDetailsService = EmployeeSalaryDetailsService;
exports.EmployeeSalaryDetailsService = EmployeeSalaryDetailsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_salary_details_entity_1.EmployeeSalaryDetails)),
    __param(1, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], EmployeeSalaryDetailsService);
//# sourceMappingURL=employee-salary-details.service.js.map