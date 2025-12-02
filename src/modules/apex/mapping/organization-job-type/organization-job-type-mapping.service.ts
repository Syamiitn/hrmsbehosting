import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationJobTypeMapping } from './entities/organization-job-type-mapping.entity';
import { CreateOrganizationJobTypeMappingDto } from './dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from './dto/update-organization-job-type-mapping.dto';
import { QueryOrganizationJobTypeMappingDto } from './dto/query-organization-job-type-mapping.dto';
import { BulkUpsertOrganizationJobTypeMappingDto } from './dto/bulk-upsert-organization-job-type-mapping.dto';
import { OrganizationJobTypeMappingHelper } from './helpers/organization-job-type-mapping.helper';

@Injectable()
export class OrganizationJobTypeMappingService {
  private readonly helper: OrganizationJobTypeMappingHelper;

  constructor(
    @InjectRepository(OrganizationJobTypeMapping)
    private readonly repo: Repository<OrganizationJobTypeMapping>,
  ) {
    this.helper = new OrganizationJobTypeMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationJobTypeMappingDto,
  ): Promise<OrganizationJobTypeMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.jobTypeId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationJobTypeMappingDto = {} as QueryOrganizationJobTypeMappingDto,
  ): Promise<OrganizationJobTypeMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.jobTypeId) where.jobTypeId = query.jobTypeId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          jobType: true,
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

  async findOne(id: string): Promise<OrganizationJobTypeMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          jobType: true,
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
    dto: UpdateOrganizationJobTypeMappingDto,
  ): Promise<OrganizationJobTypeMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.jobTypeId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.jobTypeId,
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
  //   dto: BulkUpsertOrganizationJobTypeMappingDto,
  // ): Promise<OrganizationJobTypeMapping[]> {
  //   try {
  //     const pairSet = new Set<string>();
  //     const sanitizedEntries = dto.entries.map((entry) =>
  //       this.helper.sanitizePayload(entry),
  //     );

  //     for (const entry of sanitizedEntries) {
  //       const key = `${entry.organizationId}:${entry.jobTypeId}`;
  //       if (pairSet.has(key)) {
  //         throw new ConflictException(
  //           'Duplicate organization & job type combination in payload',
  //         );
  //       }
  //       pairSet.add(key);
  //     }

  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationJobTypeMapping[] = [];

  //       for (const entry of sanitizedEntries) {
  //         let existing = await manager.findOne(OrganizationJobTypeMapping, {
  //           where: {
  //             organizationId: entry.organizationId,
  //             jobTypeId: entry.jobTypeId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationJobTypeMapping,
  //             existing,
  //             entry,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             entry.organizationId,
  //             entry.jobTypeId,
  //           );
  //           const entity = manager.create(
  //             OrganizationJobTypeMapping,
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
  dto: BulkUpsertOrganizationJobTypeMappingDto,
): Promise<OrganizationJobTypeMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationJobTypeMapping[] = [];
    const pairSet = new Set<string>();

    // 1️⃣ Sanitize all incoming entries
    const sanitizedEntries = dto.entries.map((e) =>
      this.helper.sanitizePayload(e),
    );

    // 2️⃣ Extract unique jobType IDs
    const jobTypeIds = Array.from(
      new Set(sanitizedEntries.map((e) => e.jobTypeId)),
    );

    // 3️⃣ Fetch existing mappings for relevant job types
    const existingMappings = await manager.find(OrganizationJobTypeMapping, {
      where: { jobTypeId: In(jobTypeIds) },
    });

    // 4️⃣ Convert existing records into fast lookup map
    //     Key → "organizationId:jobTypeId"
    const existingMap = new Map<string, OrganizationJobTypeMapping>();
    for (const em of existingMappings) {
      const key = `${em.organizationId}:${em.jobTypeId}`;
      existingMap.set(key, em);
    }

    // 5️⃣ Process payload entries
    for (const entry of sanitizedEntries) {
      const key = `${entry.organizationId}:${entry.jobTypeId}`;

      // 5.1 Check for duplicates inside payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & job type combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // 5.2 Update existing record
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationJobTypeMapping,
          existing,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // 5.3 Create new record
        await this.helper.ensureUniquePair(entry.organizationId, entry.jobTypeId);

        const entity = manager.create(
          OrganizationJobTypeMapping,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // 6️⃣ Deactivate old mappings NOT present in the new payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    // 7️⃣ Return all created/updated/deactivated items
    return upserts;
  });
}

}

