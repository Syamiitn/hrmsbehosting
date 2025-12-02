import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Localization } from './entities/localization.entity';
import { CreateLocalizationDto } from './dto/create-localization.dto';
import { UpdateLocalizationDto } from './dto/update-localization.dto';
import { QueryLocalizationDto } from './dto/query-localization.dto';
import { OrganizationLocalizationMappingService } from '../mapping/organization-localization/organization-localization-mapping.service';
@Injectable()
export class LocalizationService {
  constructor(
    @InjectRepository(Localization)
    private readonly repo: Repository<Localization>,
    private readonly orgJobMappingService:OrganizationLocalizationMappingService ,
  ) {}

  private async ensureUniqueCountry(country?: string, excludeId?: string) {
    if (!country) return;
    const existing = await this.repo.findOne({ where: { country } });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Localization for this country already exists',
      );
    }
  }

  private sanitizePayload<
    T extends Partial<CreateLocalizationDto | UpdateLocalizationDto>,
  >(dto: T): T {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(dto)) {
      if (typeof value === 'string') {
        sanitized[key] = value.trim();
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }

  async create(dto: CreateLocalizationDto): Promise<Localization> {
    try {
      const sanitized = this.sanitizePayload(dto);
      await this.ensureUniqueCountry(sanitized.country);
      const entity = this.repo.create(sanitized as Localization);
      
      const localization= await this.repo.save(entity);
      const companies =dto.companies || [];

const entries = companies
  .filter((c) => !!c.organizationId) 
  .map((company) => ({
    organizationId: company.organizationId!, 
    localizationId: localization['id']!,
  }));

await this.orgJobMappingService.bulkUpsert({ entries });
return localization;
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryLocalizationDto = {} as QueryLocalizationDto,
  ): Promise<Localization[]> {
    try {
      const baseWhere: Record<string, any> = {};
      const where: Record<string, any>[] = [];

      if (query.country) baseWhere.country = query.country;
      if (query.timezone) baseWhere.timezone = query.timezone;

      if (query.search) {
        const term = `%${query.search}%`;
        where.push({ country: Like(term) });
        where.push({ currency: Like(term) });
        where.push({ shiftTemplate: Like(term) });
        where.push({ timezone: Like(term) });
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

  async findOne(id: string): Promise<Localization> {
    try {
      const entity = await this.repo.findOne({ where: { id } });
      if (!entity) {
        throw new NotFoundException('Localization not found');
      }
      return entity;
    } catch (err) {
      throw err;
    }
  }

  async update(id: string, dto: UpdateLocalizationDto): Promise<Localization> {
    try {
      const sanitized = this.sanitizePayload(dto);
      if (sanitized.country) {
        await this.ensureUniqueCountry(sanitized.country, id);
      }
      const entity = await this.repo.preload({
        id,
        ...sanitized,
      } as Localization);
      if (!entity) {
        throw new NotFoundException('Localization not found');
      }
      const companies =dto.companies || [];

const entries = companies
  .filter((c) => !!c.organizationId) 
  .map((company) => ({
    organizationId: company.organizationId!, 
    localizationId: entity['id']!,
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
        throw new NotFoundException('Localization not found');
      }
    } catch (err) {
      throw err;
    }
  }
}
