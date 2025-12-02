import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository ,In} from 'typeorm';
import { OrganizationPolicyMapping } from './entities/organization-policy-mapping.entity';
import { CreateOrganizationPolicyMappingDto } from './dto/create-organization-policy-mapping.dto';
import { UpdateOrganizationPolicyMappingDto } from './dto/update-organization-policy-mapping.dto';
import { QueryOrganizationPolicyMappingDto } from './dto/query-organization-policy-mapping.dto';
import { BulkUpsertOrganizationPolicyMappingDto } from './dto/bulk-upsert-organization-policy-mapping.dto';
import { OrganizationPolicyMappingHelper } from './helpers/organization-policy-mapping.helper';

@Injectable()
export class OrganizationPolicyMappingService {
  private readonly helper: OrganizationPolicyMappingHelper;

  constructor(
    @InjectRepository(OrganizationPolicyMapping)
    private readonly repo: Repository<OrganizationPolicyMapping>,
  ) {
    this.helper = new OrganizationPolicyMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationPolicyMappingDto,
  ): Promise<OrganizationPolicyMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.policyId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationPolicyMappingDto = {} as QueryOrganizationPolicyMappingDto,
  ): Promise<OrganizationPolicyMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.policyId) where.policyId = query.policyId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          policy: true,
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

  async findOne(id: string): Promise<OrganizationPolicyMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          policy: true,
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
    dto: UpdateOrganizationPolicyMappingDto,
  ): Promise<OrganizationPolicyMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.policyId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.policyId,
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
  //   dto: BulkUpsertOrganizationPolicyMappingDto,
  // ): Promise<OrganizationPolicyMapping[]> {
  //   try {
  //     const pairSet = new Set<string>();
  //     const sanitizedEntries = dto.entries.map((entry) =>
  //       this.helper.sanitizePayload(entry),
  //     );

  //     for (const entry of sanitizedEntries) {
  //       const key = `${entry.organizationId}:${entry.policyId}`;
  //       if (pairSet.has(key)) {
  //         throw new ConflictException(
  //           'Duplicate organization & policy combination in payload',
  //         );
  //       }
  //       pairSet.add(key);
  //     }

  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationPolicyMapping[] = [];

  //       for (const entry of sanitizedEntries) {
  //         let existing = await manager.findOne(OrganizationPolicyMapping, {
  //           where: {
  //             organizationId: entry.organizationId,
  //             policyId: entry.policyId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationPolicyMapping,
  //             existing,
  //             entry,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             entry.organizationId,
  //             entry.policyId,
  //           );
  //           const entity = manager.create(
  //             OrganizationPolicyMapping,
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
  dto: BulkUpsertOrganizationPolicyMappingDto,
): Promise<OrganizationPolicyMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationPolicyMapping[] = [];
    const pairSet = new Set<string>();

    // 1️⃣ Sanitize all incoming entries
    const sanitizedEntries = dto.entries.map((e) =>
      this.helper.sanitizePayload(e),
    );

    // 2️⃣ Extract unique policy IDs
    const policyIds = Array.from(
      new Set(sanitizedEntries.map((e) => e.policyId)),
    );

    // 3️⃣ Fetch existing mappings for these policies
    const existingMappings = await manager.find(OrganizationPolicyMapping, {
      where: { policyId: In(policyIds) },
    });

    // 4️⃣ Build lookup map: "organizationId:policyId" → entity
    const existingMap = new Map<string, OrganizationPolicyMapping>();
    for (const em of existingMappings) {
      const key = `${em.organizationId}:${em.policyId}`;
      existingMap.set(key, em);
    }

    // 5️⃣ Process payload entries
    for (const entry of sanitizedEntries) {
      const key = `${entry.organizationId}:${entry.policyId}`;

      // 5.1 Check duplicates within payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & policy combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // 5.2 Update existing mapping
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationPolicyMapping,
          existing,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // 5.3 Create new mapping
        await this.helper.ensureUniquePair(entry.organizationId, entry.policyId);

        const entity = manager.create(
          OrganizationPolicyMapping,
          { ...entry, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // 6️⃣ Deactivate leftover mappings not included in the new payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    // 7️⃣ Return all upserts
    return upserts;
  });
}

}

