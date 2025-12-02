import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In } from 'typeorm';
import { OrganizationDepartmentMapping } from './entities/organization-department-mapping.entity';
import { CreateOrganizationDepartmentMappingDto } from './dto/create-organization-department-mapping.dto';
import { UpdateOrganizationDepartmentMappingDto } from './dto/update-organization-department-mapping.dto';
import { QueryOrganizationDepartmentMappingDto } from './dto/query-organization-department-mapping.dto';
import { BulkUpsertOrganizationDepartmentMappingDto } from './dto/bulk-upsert-organization-department-mapping.dto';
import { OrganizationDepartmentMappingHelper } from './helpers/organization-department-mapping.helper';

@Injectable()
export class OrganizationDepartmentMappingService {
  private readonly helper: OrganizationDepartmentMappingHelper;
  constructor(
    @InjectRepository(OrganizationDepartmentMapping)
    private readonly repo: Repository<OrganizationDepartmentMapping>,
  ) {
    this.helper = new OrganizationDepartmentMappingHelper(this.repo);
  }



  async create(
    dto: CreateOrganizationDepartmentMappingDto,
  ): Promise<OrganizationDepartmentMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(sanitized.organizationId, sanitized.departmentId);
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
       throw err;
    }
  }

  async findAll(
    query: QueryOrganizationDepartmentMappingDto = {} as QueryOrganizationDepartmentMappingDto,
  ): Promise<OrganizationDepartmentMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.departmentId) where.departmentId = query.departmentId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          department: true,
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

  async findOne(id: string): Promise<OrganizationDepartmentMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          department: true,
          createdByUser: true,
        },
      });
      if (!entity) {
        throw new NotFoundException('Mapping not found');
      }
      return entity;
    } catch (err) {
       throw err;
    }
  }

  async update(
    id: string,
    dto: UpdateOrganizationDepartmentMappingDto,
  ): Promise<OrganizationDepartmentMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.departmentId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.departmentId,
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
  //   dto: BulkUpsertOrganizationDepartmentMappingDto,
  // ): Promise<OrganizationDepartmentMapping[]> {
  //   try {
  //     return await this.repo.manager.transaction(async (manager) => {
  //       const upserts: OrganizationDepartmentMapping[] = [];
  //       const pairSet = new Set<string>();

  //       for (const entry of dto.entries) {
  //         const sanitized = this.helper.sanitizePayload(entry);
  //         const key = `${sanitized.organizationId}:${sanitized.departmentId}`;
  //         if (pairSet.has(key)) {
  //           throw new ConflictException(
  //             'Duplicate organization & department combination in payload',
  //           );
  //         }
  //         pairSet.add(key);

  //         let existing = await manager.findOne(OrganizationDepartmentMapping, {
  //           where: {
  //             organizationId: sanitized.organizationId,
  //             departmentId: sanitized.departmentId,
  //           },
  //         });

  //         if (existing) {
  //           existing = manager.merge(
  //             OrganizationDepartmentMapping,
  //             existing,
  //             sanitized,
  //           );
  //           upserts.push(await manager.save(existing));
  //         } else {
  //           await this.helper.ensureUniquePair(
  //             sanitized.organizationId,
  //             sanitized.departmentId,
  //           );
  //           const entity = manager.create(
  //             OrganizationDepartmentMapping,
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
  dto: BulkUpsertOrganizationDepartmentMappingDto,
): Promise<OrganizationDepartmentMapping[]> {
  return await this.repo.manager.transaction(async (manager) => {
    const upserts: OrganizationDepartmentMapping[] = [];
    const pairSet = new Set<string>();

    // Extract unique department IDs from payload
    const departmentIds = Array.from(new Set(dto.entries.map(e => e.departmentId)));

    // Fetch all existing mappings for these departments
    const existingMappings = await manager.find(OrganizationDepartmentMapping, {
      where: { departmentId: In(departmentIds) }, 
    });

    // existing mappings
    const existingMap = new Map<string, OrganizationDepartmentMapping>();
    for (const em of existingMappings) {
      existingMap.set(`${em.organizationId}:${em.departmentId}`, em);
    }

    // Process incoming entries
    for (const entry of dto.entries) {
      const sanitized = this.helper.sanitizePayload(entry);
      const key = `${sanitized.organizationId}:${sanitized.departmentId}`;

      if (pairSet.has(key)) {
        throw new ConflictException(
          'Duplicate organization & department combination in payload',
        );
      }
      pairSet.add(key);

      const existing = existingMap.get(key);

      if (existing) {
        //update existing mapping
        existingMap.delete(key);
        const merged = manager.merge(OrganizationDepartmentMapping, existing, { ...sanitized, isActive: true });
        upserts.push(await manager.save(merged));
      } else {
        //Create new mapping
        await this.helper.ensureUniquePair(sanitized.organizationId, sanitized.departmentId);
        const entity = manager.create(OrganizationDepartmentMapping, { ...sanitized, isActive: true });
        upserts.push(await manager.save(entity));
      }
    }

    //Deactivate old mappings missing from incoming payload
    for (const remaining of existingMap.values()) {
      remaining.isActive = false;
      upserts.push(await manager.save(remaining));
    }

    return upserts;
  });
}


  


}
