import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationHolidayMapping } from './entities/organization-holiday-mapping.entity';
import { CreateOrganizationHolidayMappingDto } from './dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from './dto/update-organization-holiday-mapping.dto';
import { QueryOrganizationHolidayMappingDto } from './dto/query-organization-holiday-mapping.dto';
import { BulkUpsertOrganizationHolidayMappingDto } from './dto/bulk-upsert-organization-holiday-mapping.dto';
import { OrganizationHolidayMappingHelper } from './helpers/organization-holiday-mapping.helper';

@Injectable()
export class OrganizationHolidayMappingService {
  private readonly helper: OrganizationHolidayMappingHelper;

  constructor(
    @InjectRepository(OrganizationHolidayMapping)
    private readonly repo: Repository<OrganizationHolidayMapping>,
  ) {
    this.helper = new OrganizationHolidayMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationHolidayMappingDto,
  ): Promise<OrganizationHolidayMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.holidayId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationHolidayMappingDto = {} as QueryOrganizationHolidayMappingDto,
  ): Promise<OrganizationHolidayMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.holidayId) where.holidayId = query.holidayId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          holiday: true,
          createdByUser: true,
        },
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

  async findOne(id: string): Promise<OrganizationHolidayMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          holiday: true,
          createdByUser: true,
        },
      });
      if (!entity) {
        throw new NotFoundException('Mapping not found');
      }
      return entity;
    } catch (err) {
      if (err instanceof NotFoundException) throw err;
      throw err;
    }
  }

  async update(
    id: string,
    dto: UpdateOrganizationHolidayMappingDto,
  ): Promise<OrganizationHolidayMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.holidayId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.holidayId,
          id,
        );
      }
      const entity = await this.repo.preload({ id, ...sanitized });
      if (!entity) {
        throw new NotFoundException('Mapping not found');
      }
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      const result = await this.repo.delete(id);
      if (!result.affected) {
        throw new NotFoundException('Mapping not found');
      }
    } catch (err) {
      throw err;
    }
  }

  // async bulkUpsert(
  //   dto: BulkUpsertOrganizationHolidayMappingDto,
  // ): Promise<OrganizationHolidayMapping[]> {
  //   try {
  //     const pairSet = new Set<string>();
  //     const sanitizedEntries = dto.entries.map((entry) =>
  //       this.helper.sanitizePayload(entry),
  //     );

  //     for (const entry of sanitizedEntries) {
  //       const key = `${entry.organizationId}:${entry.holidayId}`;
  //       if (pairSet.has(key)) {
  //         throw new ConflictException(
  //           'Duplicate organization & holiday combination in payload',
  //         );
  //       }
  //       pairSet.add(key);
  //     }

  //     return await this.repo.manager.transaction(async (manager) => {
  //       const results: OrganizationHolidayMapping[] = [];

  //       for (const entry of sanitizedEntries) {
  //         let existing = await manager.findOne(OrganizationHolidayMapping, {
  //           where: {
  //             organizationId: entry.organizationId,
  //             holidayId: entry.holidayId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationHolidayMapping,
  //             existing,
  //             entry,
  //           );
  //           results.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             entry.organizationId,
  //             entry.holidayId,
  //           );
  //           const entity = manager.create(OrganizationHolidayMapping, entry);
  //           results.push(await manager.save(entity));
  //         }
  //       }

  //       return results;
  //     });
  //   } catch (err) {
  //     throw err;
  //   }
  // }
  async bulkUpsert(
  dto: BulkUpsertOrganizationHolidayMappingDto,
): Promise<OrganizationHolidayMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationHolidayMapping[] = [];
    const pairSet = new Set<string>();

    // Sanitize all incoming entries
    const sanitizedEntries = dto.entries.map((e) =>
      this.helper.sanitizePayload(e),
    );

    // Extract unique holiday IDs from payload
    const holidayIds = Array.from(
      new Set(sanitizedEntries.map((e) => e.holidayId)),
    );

    // Fetch existing mappings for relevant holidays
    const existingMappings = await manager.find(OrganizationHolidayMapping, {
      where: { holidayId: In(holidayIds) },
    });

    // Map for fast lookup: "organizationId:holidayId" → entity
    const existingMap = new Map<string, OrganizationHolidayMapping>();
    for (const em of existingMappings) {
      existingMap.set(`${em.organizationId}:${em.holidayId}`, em);
    }

    // Process payload entries
    for (const entry of sanitizedEntries) {
      const key = `${entry.organizationId}:${entry.holidayId}`;

      // Check duplicate inside the payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & holiday combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // Update existing mapping
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationHolidayMapping,
          existing,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // Create new mapping
        await this.helper.ensureUniquePair(entry.organizationId, entry.holidayId);

        const entity = manager.create(
          OrganizationHolidayMapping,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // Deactivate old mappings not included in new payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    return upserts;
  });
}

}

