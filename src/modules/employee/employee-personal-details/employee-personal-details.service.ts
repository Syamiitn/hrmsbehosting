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
import { EmployeePersonalDetails } from './entities/employee-personal-details.entity';
import { CreateEmployeePersonalDetailsDto } from './dto/create-employee-personal-details.dto';
import { UpdateEmployeePersonalDetailsDto } from './dto/update-employee-personal-details.dto';
import { QueryEmployeePersonalDetailsDto } from './dto/query-employee-personal-details.dto';

@Injectable()
export class EmployeePersonalDetailsService {
  constructor(
    @InjectRepository(EmployeePersonalDetails)
    private readonly repo: Repository<EmployeePersonalDetails>,
    @InjectRepository(Employee) private readonly empRepo: Repository<Employee>,
  ) {}

  private async ensureEmployeeExists(id: string) {
    const emp = await this.empRepo.findOne({ where: { id } });
    if (!emp) throw new BadRequestException('employeeId does not exist');
  }

  private normalizeStringArray(
    arr?: string[] | null,
  ): string[] | null | undefined {
    if (arr == null) return arr as any;
    const clean = Array.from(
      new Set(arr.map((s) => String(s).trim()).filter(Boolean)),
    );
    return clean;
  }

  private validate(dto: {
    maritalStatus?: string;
    spouseName?: string;
    disability?: boolean;
    disabilityDetails?: string;
    phoneNumber?: string;
    emergencyContactNumber?: string;
  }) {
    if (
      dto.maritalStatus &&
      dto.maritalStatus !== 'married' &&
      dto.spouseName
    ) {
      // allow but optional; no throw
    }
    if (dto.disability && !dto.disabilityDetails) {
      throw new BadRequestException(
        'disabilityDetails required when disability is true',
      );
    }
    const phonePattern = /^[+0-9()\-\s]*$/;
    if (dto.phoneNumber && !phonePattern.test(dto.phoneNumber))
      throw new BadRequestException('Invalid phoneNumber');
    if (
      dto.emergencyContactNumber &&
      !phonePattern.test(dto.emergencyContactNumber)
    )
      throw new BadRequestException('Invalid emergencyContactNumber');
  }

  // Syncing into Employee is skipped because the master Employee record does not store these fields in current schema.

  async create(
    dto: CreateEmployeePersonalDetailsDto,
  ): Promise<EmployeePersonalDetails> {
    try {
      await this.ensureEmployeeExists(dto.employeeId);
      const existing = await this.repo.findOne({
        where: { employeeId: dto.employeeId },
      });
      if (existing)
        throw new ConflictException(
          'Personal details already exist for this employee',
        );
      this.validate(dto as any);
      const entity = this.repo.create({
        ...(dto as any),
        languagesKnown: this.normalizeStringArray(dto.languagesKnown),
      });
      const saved = (await this.repo.save(
        entity as any,
      )) as EmployeePersonalDetails;
      return saved;
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof ConflictException
      )
        throw err;
      throw new InternalServerErrorException(
        'Failed to create personal details',
      );
    }
  }

  async findAll(
    query: QueryEmployeePersonalDetailsDto,
  ): Promise<EmployeePersonalDetails[]> {
    try {
      const base: any = {};
      if (query.employeeId) base.employeeId = query.employeeId;
      if (query.maritalStatus) base.maritalStatus = query.maritalStatus;
      if (query.bloodGroup) base.bloodGroup = query.bloodGroup;
      const orderBy = query.sortBy ?? 'createdAt';
      const orderDir: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as any;
      const options: any = { where: base, order: { [orderBy]: orderDir } };
      if (query.page && query.limit) {
        options.skip = (query.page - 1) * query.limit;
        options.take = query.limit;
      }
      return await this.repo.find(options);
    } catch {
      throw new InternalServerErrorException(
        'Failed to fetch personal details',
      );
    }
  }

  async findOne(id: string): Promise<EmployeePersonalDetails> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Personal details not found');
    return entity;
  }

  async update(
    id: string,
    dto: UpdateEmployeePersonalDetailsDto,
  ): Promise<EmployeePersonalDetails> {
    try {
      const current = await this.repo.findOne({ where: { id } });
      if (!current) throw new NotFoundException('Personal details not found');
      // employeeId is immutable after creation in this schema
      this.validate(dto as any);
      const updated = await this.repo.preload({
        id,
        ...(dto as any),
        languagesKnown: this.normalizeStringArray(dto.languagesKnown),
      });
      if (!updated) throw new NotFoundException('Personal details not found');
      console.log(updated,111111111111111111111111)
      const saved = await this.repo.save(updated);
      console.log(saved,222222222222222222222222)
      return saved;
    } catch (err: any) {
      if (
        err instanceof BadRequestException ||
        err instanceof NotFoundException ||
        err instanceof ConflictException
      )
        throw err.message;
      throw new InternalServerErrorException(
        err.message??'Failed to update personal details',
      );
    }
  }

  async remove(id: string): Promise<void> {
    const result = await this.repo.delete(id);
    if (!result.affected)
      throw new NotFoundException('Personal details not found');
  }
}
