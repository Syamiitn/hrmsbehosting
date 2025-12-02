import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationDesignationMapping } from './entities/organization-designation-mapping.entity';
import { CreateOrganizationDesignationMappingDto } from './dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from './dto/update-organization-designation-mapping.dto';
import { QueryOrganizationDesignationMappingDto } from './dto/query-organization-designation-mapping.dto';
import { BulkUpsertOrganizationDesignationMappingDto } from './dto/bulk-upsert-organization-designation-mapping.dto';
import { OrganizationDesignationMappingHelper } from './helpers/organization-designation-mapping.helper';

@Injectable()
export class OrganizationDesignationMappingService {
   private readonly helper: OrganizationDesignationMappingHelper;
  constructor(
    @InjectRepository(OrganizationDesignationMapping)
    private readonly repo: Repository<OrganizationDesignationMapping>,
  ) {
    this.helper = new OrganizationDesignationMappingHelper(this.repo);
  }



  async create(
    dto: CreateOrganizationDesignationMappingDto,
  ): Promise<OrganizationDesignationMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(sanitized.organizationId, sanitized.designationId);
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
     throw err;
    }
  }

  async findAll(
    query: QueryOrganizationDesignationMappingDto = {} as QueryOrganizationDesignationMappingDto,
  ): Promise<OrganizationDesignationMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.designationId) where.designationId = query.designationId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          designation: true,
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

  async findOne(id: string): Promise<OrganizationDesignationMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          designation: true,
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
    dto: UpdateOrganizationDesignationMappingDto,
  ): Promise<OrganizationDesignationMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.designationId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.designationId,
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
  //   dto: BulkUpsertOrganizationDesignationMappingDto,
  // ): Promise<OrganizationDesignationMapping[]> {
  //   try {
  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationDesignationMapping[] = [];
  //       const pairSet = new Set<string>();

  //       for (const entry of dto.entries) {
  //         const sanitized = this.helper.sanitizePayload(entry);
  //         const key = `${sanitized.organizationId}:${sanitized.designationId}`;
  //         if (pairSet.has(key)) {
  //           throw new ConflictException(
  //             'Duplicate organization & designation combination in payload',
  //           );
  //         }
  //         pairSet.add(key);

  //         let existing = await manager.findOne(
  //           OrganizationDesignationMapping,
  //           {
  //             where: {
  //               organizationId: sanitized.organizationId,
  //               designationId: sanitized.designationId,
  //             },
  //           },
  //         );

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationDesignationMapping,
  //             existing,
  //             sanitized,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             sanitized.organizationId,
  //             sanitized.designationId,
  //           );
  //           const entity = manager.create(
  //             OrganizationDesignationMapping,
  //             sanitized,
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
  dto: BulkUpsertOrganizationDesignationMappingDto,
): Promise<OrganizationDesignationMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationDesignationMapping[] = [];
    const pairSet = new Set<string>();

    // Extract unique designation IDs from payload
    const designationIds = Array.from(
      new Set(dto.entries.map((e) => e.designationId)),
    );

    // Fetch existing mappings for only relevant designation IDs
    const existingMappings = await manager.find(OrganizationDesignationMapping, {
      where: { designationId: In(designationIds) },
    });

    // Map for fast lookup: "organizationId:designationId" → entity
    const existingMap = new Map<string, OrganizationDesignationMapping>();
    for (const em of existingMappings) {
      existingMap.set(`${em.organizationId}:${em.designationId}`, em);
    }

    // Process incoming entries
    for (const entry of dto.entries) {
      const sanitized = this.helper.sanitizePayload(entry);
      const key = `${sanitized.organizationId}:${sanitized.designationId}`;

      // Check duplicate in same request payload
      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & designation combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        // Update existing mapping
        existingMap.delete(key);

        const merged = manager.merge(
          OrganizationDesignationMapping,
          existing,
          { ...sanitized, isActive: true },
        );

        upserts.push(await manager.save(merged));
      } else {
        // Create new mapping
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.designationId,
        );

        const entity = manager.create(
          OrganizationDesignationMapping,
          { ...sanitized, isActive: true },
        );

        upserts.push(await manager.save(entity));
      }
    }

    // Deactivate mappings not present in incoming payload
    for (const leftover of existingMap.values()) {
      leftover.isActive = false;
      upserts.push(await manager.save(leftover));
    }

    return upserts;
  });
}



}

