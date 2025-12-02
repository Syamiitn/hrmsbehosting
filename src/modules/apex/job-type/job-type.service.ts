import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { JobType } from './entities/job-type.entity';
import { CreateJobTypeDto } from './dto/create-job-type.dto';
import { UpdateJobTypeDto } from './dto/update-job-type.dto';
import { QueryJobTypeDto } from './dto/query-job-type.dto';
import { OrganizationJobTypeMappingService } from '../mapping/organization-job-type/organization-job-type-mapping.service';

@Injectable()
export class JobTypeService {
  constructor(
    @InjectRepository(JobType)
    private readonly repo: Repository<JobType>,
     private readonly orgJobMappingService:OrganizationJobTypeMappingService ,
  ) {}

  private async ensureUniqueCode(code?: string, excludeId?: string) {
    if (!code) return;
    const existing = await this.repo.findOne({ where: { code } });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException('Job type code already exists');
    }
  }

  async create(dto: CreateJobTypeDto): Promise<JobType> {
    try {
      await this.ensureUniqueCode(dto.code);
      const entity = this.repo.create(dto as unknown as JobType);
      const jobType=await this.repo.save(entity);
      const companies =dto.companies || [];

const entries = companies
  .filter((c) => !!c.organizationId) 
  .map((company) => ({
    organizationId: company.organizationId!, 
    jobTypeId: jobType['id']!,
  }));

await this.orgJobMappingService.bulkUpsert({ entries });
return jobType;
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryJobTypeDto = {} as QueryJobTypeDto,
  ): Promise<JobType[]> {
    try {
      const where: any[] = [];
      const baseWhere: any = {};

      if (query.category) baseWhere.category = query.category;
      if (query.jobType) baseWhere.jobType = query.jobType;
      if (query.payrollType) baseWhere.payrollType = query.payrollType;
      if (query.status) baseWhere.status = query.status;

      if (query.search) {
        const term = `%${query.search}%`;
        where.push({ code: Like(term) });
        where.push({ category: Like(term) });
        where.push({ jobType: Like(term) });
        where.push({ payrollType: Like(term) });
        where.push({ example: Like(term) });
        where.push({ companies: Like(term) });
      }

      const sortColumn = query.sortBy ?? 'createdAt';
      const sortDirection: 'ASC' | 'DESC' = (query.sortOrder ?? 'DESC') as
        | 'ASC'
        | 'DESC';

      const options: any = {
        where: where.length
          ? where.map((condition) => ({ ...condition, ...baseWhere }))
          : baseWhere,
        order: { [sortColumn]: sortDirection },
      };

      if (query.page && query.limit) {
        options.take = query.limit;
        options.skip = (query.page - 1) * query.limit;
      }

      return await this.repo.find(options);
    } catch (err) {
      throw err;
    }
  }

  async findOne(id: string): Promise<JobType> {
    try {
      const entity = await this.repo.findOne({ where: { id } });
      if (!entity) {
        throw new NotFoundException('Job type not found');
      }
      return entity;
    } catch (err) {
      if (err instanceof NotFoundException) {
        throw err;
      }
      throw err;
    }
  }

  async update(id: string, dto: UpdateJobTypeDto): Promise<JobType> {
    try {
      if (dto.code) {
        await this.ensureUniqueCode(dto.code, id);
      }
      const entity = await this.repo.preload({ id, ...dto } as JobType);
      if (!entity) {
        throw new NotFoundException('Job type not found');
      }
      const companies = dto.companies || [];
    
    const entries = companies
  .filter((c) => !!c.organizationId) 
  .map((company) => ({
    organizationId: company.organizationId!, 
    jobTypeId: entity.id!,
  }));

await this.orgJobMappingService.bulkUpsert({ entries });
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected) {
        throw new NotFoundException('Job type not found');
      }
    } catch (err) {
      throw err;
    }
  }
}
