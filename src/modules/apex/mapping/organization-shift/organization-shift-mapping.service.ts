import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationShiftMapping } from './entities/organization-shift-mapping.entity';
import { CreateOrganizationShiftMappingDto } from './dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from './dto/update-organization-shift-mapping.dto';
import { QueryOrganizationShiftMappingDto } from './dto/query-organization-shift-mapping.dto';
import { BulkUpsertOrganizationShiftMappingDto } from './dto/bulk-upsert-organization-shift-mapping.dto';
import { OrganizationShiftMappingHelper } from './helpers/organization-shift-mapping.helper';

@Injectable()
export class OrganizationShiftMappingService {
  private readonly helper: OrganizationShiftMappingHelper;

  constructor(
    @InjectRepository(OrganizationShiftMapping)
    private readonly repo: Repository<OrganizationShiftMapping>,
  ) {
    this.helper = new OrganizationShiftMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationShiftMappingDto,
  ): Promise<OrganizationShiftMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.shiftId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationShiftMappingDto = {} as QueryOrganizationShiftMappingDto,
  ): Promise<OrganizationShiftMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.shiftId) where.shiftId = query.shiftId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          shift: true,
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

  async findOne(id: string): Promise<OrganizationShiftMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          shift: true,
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
    dto: UpdateOrganizationShiftMappingDto,
  ): Promise<OrganizationShiftMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.shiftId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.shiftId,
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
  //   dto: BulkUpsertOrganizationShiftMappingDto,
  // ): Promise<OrganizationShiftMapping[]> {
  //   try {
  //     const pairSet = new Set<string>();
  //     const sanitizedEntries = dto.entries.map((entry) =>
  //       this.helper.sanitizePayload(entry),
  //     );

  //     for (const entry of sanitizedEntries) {
  //       const key = `${entry.organizationId}:${entry.shiftId}`;
  //       if (pairSet.has(key)) {
  //         throw new ConflictException(
  //           'Duplicate organization & shift combination in payload',
  //         );
  //       }
  //       pairSet.add(key);
  //     }

  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationShiftMapping[] = [];

  //       for (const entry of sanitizedEntries) {
  //         let existing = await manager.findOne(OrganizationShiftMapping, {
  //           where: {
  //             organizationId: entry.organizationId,
  //             shiftId: entry.shiftId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationShiftMapping,
  //             existing,
  //             entry,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             entry.organizationId,
  //             entry.shiftId,
  //           );
  //           const entity = manager.create(
  //             OrganizationShiftMapping,
  //             entry,
  //           );
  //           upserts.push(await manager.save(entity));
  //         }
  //       }

  //       return upserts;
  //     });
  //   } catch (err) {
  //     throw err;
  //   }
  // }
  async bulkUpsert(
  dto: BulkUpsertOrganizationShiftMappingDto,
): Promise<OrganizationShiftMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationShiftMapping[] = [];
    const pairSet = new Set<string>();

    // Sanitize all incoming entries
    const sanitizedEntries = dto.entries.map((entry) =>
      this.helper.sanitizePayload(entry),
    );

    // Extract unique shift IDs from payload
    const shiftIds = Array.from(
      new Set(sanitizedEntries.map((e) => e.shiftId)),
    );

    // Fetch all existing mappings for these shifts
    const existingMappings = await manager.find(OrganizationShiftMapping, {
      where: { shiftId: In(shiftIds) },
    });

    // Map existing entries for fast lookup
    const existingMap = new Map<string, OrganizationShiftMapping>();
    for (const em of existingMappings) {
      existingMap.set(`${em.organizationId}:${em.shiftId}`, em);
    }

    // Process sanitized entries
    for (const entry of sanitizedEntries) {
      const key = `${entry.organizationId}:${entry.shiftId}`;

      // Check duplicate in payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & shift combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // Update existing mapping
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationShiftMapping,
          existing,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // Create new mapping
        await this.helper.ensureUniquePair(entry.organizationId, entry.shiftId);

        const entity = manager.create(
          OrganizationShiftMapping,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // Deactivate mappings not included in payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    return upserts;
  });
}

}

