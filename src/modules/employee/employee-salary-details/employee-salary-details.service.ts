import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from '../employee/entities/employee.entity';
import {
  EmployeeSalaryDetails,
  PayFrequency,
} from './entities/employee-salary-details.entity';
import { CreateEmployeeSalaryDetailsDto } from './dto/create-employee-salary-details.dto';
import { UpdateEmployeeSalaryDetailsDto } from './dto/update-employee-salary-details.dto';
import { QueryEmployeeSalaryDetailsDto } from './dto/query-employee-salary-details.dto';

@Injectable()
export class EmployeeSalaryDetailsService {
  constructor(
    @InjectRepository(EmployeeSalaryDetails)
    private readonly repo: Repository<EmployeeSalaryDetails>,
    @InjectRepository(Employee) private readonly empRepo: Repository<Employee>,
  ) {}

  private toDate(value?: string | Date | null): Date | null {
    if (!value) return null;
    return value instanceof Date ? value : new Date(value);
  }

  private async ensureEmployeeExists(id: string): Promise<Employee> {
    const emp = await this.empRepo.findOne({ where: { id } });
    if (!emp) throw new BadRequestException('employeeId does not exist');
    return emp;
  }

  private validateRange(from?: string, to?: string) {
    const f = this.toDate(from);
    const t = this.toDate(to);
    if (f && t && t < f)
      throw new BadRequestException(
        'effectiveTo cannot be before effectiveFrom',
      );
  }

  private toFixed2(n: number): string {
    const v = Math.max(0, Math.round(n * 100) / 100);
    return v.toFixed(2);
  }

  private compute(params: {
    basic?: number;
    hra?: number;
    allowances?: number;
    deductions?: number;
    varPct?: number;
    hourlyRate?: number;
    stdHoursPerWeek?: number;
    bonusAnnual?: number;
    otherEarnings?: number;
    otherDeductions?: number;
    taxPct?: number;
    freq?: PayFrequency;
  }) {
    const basic = params.basic ?? 0;
    const hra = params.hra ?? 0;
    const allowances = params.allowances ?? 0;
    const deductions = params.deductions ?? 0;
    const varPct = params.varPct ?? 0;
    const hourly = params.hourlyRate ?? 0;
    const stdHours = params.stdHoursPerWeek ?? 0;
    const monthlyFromHourly =
      hourly > 0 && stdHours > 0 ? hourly * stdHours * 4.333 : 0;
    const bonusMonthly = (params.bonusAnnual ?? 0) / 12;
    const otherEarnings = params.otherEarnings ?? 0;
    const otherDeductions = params.otherDeductions ?? 0;
    const taxPct = params.taxPct ?? 0;
    // base comprises explicit basic plus equivalent from hourly
    const base = basic + monthlyFromHourly;
    const variable = base * (varPct / 100);
    const grossMonthly =
      base + hra + allowances + variable + bonusMonthly + otherEarnings;
    const taxWithheld = grossMonthly * (taxPct / 100);
    const netMonthly = Math.max(
      0,
      grossMonthly - deductions - otherDeductions - taxWithheld,
    );
    const annualCtc = grossMonthly * 12;
    return {
      grossMonthly: this.toFixed2(grossMonthly),
      netMonthly: this.toFixed2(netMonthly),
      annualCtc: this.toFixed2(annualCtc),
    };
  }

  async create(
    dto: CreateEmployeeSalaryDetailsDto,
  ): Promise<EmployeeSalaryDetails> {
    try {
      await this.ensureEmployeeExists(dto.employeeId);
      const exists = await this.repo.findOne({
        where: { employee: { id: dto.employeeId } },
      });
      if (exists)
        throw new ConflictException(
          'Salary details already exist for this employee',
        );
      this.validateRange(dto.effectiveFrom, dto.effectiveTo);
      const freq = dto.payFrequency ?? PayFrequency.MONTHLY;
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
        employee: {id:dto.employeeId},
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
      } as any);
      const saved = (await this.repo.save(
        entity as any,
      )) as EmployeeSalaryDetails;
      return saved;
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof ConflictException
      )
        throw err;
      throw new InternalServerErrorException(err.message ??'Failed to create salary details');
    }
  }

  async findAll(
    query: QueryEmployeeSalaryDetailsDto,
  ): Promise<EmployeeSalaryDetails[]> {
    try {
      const base: any = {};
      if (query.employeeId) base.employeeId = query.employeeId;
      if (query.currency) base.currency = query.currency;
      if (query.payFrequency) base.payFrequency = query.payFrequency;
      const orderBy = query.sortBy ?? 'createdAt';
      const orderDir: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as any;
      const options: any = { where: base, order: { [orderBy]: orderDir } };
      if (query.page && query.limit) {
        options.skip = (query.page - 1) * query.limit;
        options.take = query.limit;
      }
      return await this.repo.find(options);
    } catch {
      throw new InternalServerErrorException('Failed to fetch salary details');
    }
  }

  async findOne(id: string): Promise<EmployeeSalaryDetails> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Salary details not found');
    return entity;
  }

  async update(
    id: string,
    dto: UpdateEmployeeSalaryDetailsDto,
  ): Promise<EmployeeSalaryDetails> {
    try {
      const current = await this.repo.findOne({ where: { id } });
      if (!current) throw new NotFoundException('Salary details not found');
      const emp = await this.ensureEmployeeExists(
        dto.employeeId ?? current.employeeId,
      );
      this.validateRange(
        dto.effectiveFrom ?? current.effectiveFrom ?? undefined,
        dto.effectiveTo ?? current.effectiveTo ?? undefined,
      );
      const basic = dto.basicPay ?? Number(current.basicPay);
      const hra = dto.hra ?? Number(current.hra);
      const allowances = dto.allowances ?? Number(current.allowances);
      const deductions = dto.deductions ?? Number(current.deductions);
      const varPct =
        dto.variablePayPercent ?? Number(current.variablePayPercent);
      const hourly = dto.hourlyRate ?? Number(current.hourlyRate);
      const stdHours =
        dto.standardHoursPerWeek ?? Number(current.standardHoursPerWeek);
      const bonusAnnual = dto.bonusAnnual ?? Number(current.bonusAnnual);
      const otherEarnings = dto.otherEarnings ?? Number(current.otherEarnings);
      const otherDeductions =
        dto.otherDeductions ?? Number(current.otherDeductions);
      const taxPct =
        dto.taxWithholdingPercent ?? Number(current.taxWithholdingPercent);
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
      } as any);
      if (!updated) throw new NotFoundException('Salary details not found');
      return await this.repo.save(updated);
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof NotFoundException
      )
        throw err;
      throw new InternalServerErrorException('Failed to update salary details');
    }
  }

  async remove(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (!result.affected)
      throw new NotFoundException('Salary details not found');
  }
}
