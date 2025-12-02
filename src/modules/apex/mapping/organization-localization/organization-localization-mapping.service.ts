import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationLocalizationMapping } from './entities/organization-localization-mapping.entity';
import { CreateOrganizationLocalizationMappingDto } from './dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from './dto/update-organization-localization-mapping.dto';
import { QueryOrganizationLocalizationMappingDto } from './dto/query-organization-localization-mapping.dto';
import { BulkUpsertOrganizationLocalizationMappingDto } from './dto/bulk-upsert-organization-localization-mapping.dto';
import { OrganizationLocalizationMappingHelper } from './helpers/organization-localization-mapping.helper';

@Injectable()
export class OrganizationLocalizationMappingService {
  private readonly helper: OrganizationLocalizationMappingHelper;

  constructor(
    @InjectRepository(OrganizationLocalizationMapping)
    private readonly repo: Repository<OrganizationLocalizationMapping>,
  ) {
    this.helper = new OrganizationLocalizationMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationLocalizationMappingDto,
  ): Promise<OrganizationLocalizationMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.localizationId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationLocalizationMappingDto = {} as QueryOrganizationLocalizationMappingDto,
  ): Promise<OrganizationLocalizationMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.localizationId) where.localizationId = query.localizationId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          localization: true,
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

  async findOne(id: string): Promise<OrganizationLocalizationMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          localization: true,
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
    dto: UpdateOrganizationLocalizationMappingDto,
  ): Promise<OrganizationLocalizationMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.localizationId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.localizationId,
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
  //   dto: BulkUpsertOrganizationLocalizationMappingDto,
  // ): Promise<OrganizationLocalizationMapping[]> {
  //   try {
  //     const pairSet = new Set<string>();
  //     const sanitizedEntries = dto.entries.map((entry) =>
  //       this.helper.sanitizePayload(entry),
  //     );

  //     for (const entry of sanitizedEntries) {
  //       const key = `${entry.organizationId}:${entry.localizationId}`;
  //       if (pairSet.has(key)) {
  //         throw new ConflictException(
  //           'Duplicate organization & localization combination in payload',
  //         );
  //       }
  //       pairSet.add(key);
  //     }

  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationLocalizationMapping[] = [];

  //       for (const entry of sanitizedEntries) {
  //         let existing = await manager.findOne(OrganizationLocalizationMapping, {
  //           where: {
  //             organizationId: entry.organizationId,
  //             localizationId: entry.localizationId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationLocalizationMapping,
  //             existing,
  //             entry,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             entry.organizationId,
  //             entry.localizationId,
  //           );
  //           const entity = manager.create(
  //             OrganizationLocalizationMapping,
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
  dto: BulkUpsertOrganizationLocalizationMappingDto,
): Promise<OrganizationLocalizationMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationLocalizationMapping[] = [];
    const pairSet = new Set<string>();

    // 1️⃣ Sanitize all incoming entries
    const sanitizedEntries = dto.entries.map((e) =>
      this.helper.sanitizePayload(e),
    );

    // 2️⃣ Extract unique localization IDs
    const localizationIds = Array.from(
      new Set(sanitizedEntries.map((e) => e.localizationId)),
    );

    // 3️⃣ Fetch existing mappings for these localization IDs
    const existingMappings = await manager.find(OrganizationLocalizationMapping, {
      where: { localizationId: In(localizationIds) },
    });

    // 4️⃣ Build lookup map for fast access
    const existingMap = new Map<string, OrganizationLocalizationMapping>();
    for (const em of existingMappings) {
      const key = `${em.organizationId}:${em.localizationId}`;
      existingMap.set(key, em);
    }

    // 5️⃣ Process payload entries
    for (const entry of sanitizedEntries) {
      const key = `${entry.organizationId}:${entry.localizationId}`;

      // 5.1 Check for duplicates within payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & localization combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // 5.2 Update existing mapping
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationLocalizationMapping,
          existing,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // 5.3 Create new mapping
        await this.helper.ensureUniquePair(entry.organizationId, entry.localizationId);

        const entity = manager.create(
          OrganizationLocalizationMapping,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // 6️⃣ Deactivate leftover mappings not present in the new payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    // 7️⃣ Return updated, created, and deactivated records
    return upserts;
  });
}

}

