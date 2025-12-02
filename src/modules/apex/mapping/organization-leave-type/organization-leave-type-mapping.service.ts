import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository,In, EntityManager } from 'typeorm';
import { OrganizationLeaveTypeMapping } from './entities/organization-leave-type-mapping-entity';
import { CreateOrganizationLeaveTypeMappingDto } from './dto/create-organization-leave-type-mapping.dto';
import { QueryOrganizationLeaveTypeMappingDto } from './dto/query-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from './dto/update-organization-leave-type-mapping.dto';
import { BulkUpsertOrganizationLeaveTypeMappingDto } from './dto/bulk-upsert-organization-leave-type-mapping.dto';
import { OrganizationLeaveTypeMappingHelper } from './helpers/organization-leave-type-mapping.helper';

@Injectable()
export class OrganizationLeaveTypeMappingService {
  private readonly helper: OrganizationLeaveTypeMappingHelper;


  constructor(
    @InjectRepository(OrganizationLeaveTypeMapping)
    private readonly repo: Repository<OrganizationLeaveTypeMapping>,
  ) {
    this.helper = new OrganizationLeaveTypeMappingHelper(this.repo);
  }

  async create(
    dto: CreateOrganizationLeaveTypeMappingDto,
  ): Promise<OrganizationLeaveTypeMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      await this.helper.ensureUniquePair(
        sanitized.organizationId,
        sanitized.leaveTypeId,
      );
      const entity = this.repo.create(sanitized);
      return await this.repo.save(entity);
    } catch (err) {
      throw err;
    }
  }

  async findAll(
    query: QueryOrganizationLeaveTypeMappingDto = {} as QueryOrganizationLeaveTypeMappingDto,
  ): Promise<OrganizationLeaveTypeMapping[]> {
    try {
      const where: Record<string, any> = {};
      if (query.organizationId) where.organizationId = query.organizationId;
      if (query.leaveTypeId) where.jobTypeId = query.leaveTypeId;
      if (typeof query.isActive === 'boolean') where.isActive = query.isActive;
      if (query.createdByUserId) where.createdByUserId = query.createdByUserId;

      const sortBy = query.sortBy ?? 'createdAt';
      const sortOrder = (query.sortOrder ?? 'DESC') as 'ASC' | 'DESC';

      const options: any = {
        where,
        order: { [sortBy]: sortOrder },
        relations: {
          organization: true,
          leaveType: true,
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

  async findOne(id: string): Promise<OrganizationLeaveTypeMapping> {
    try {
      const entity = await this.repo.findOne({
        where: { id },
        relations: {
          organization: true,
          leaveType: true,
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
    dto: UpdateOrganizationLeaveTypeMappingDto,
  ): Promise<OrganizationLeaveTypeMapping> {
    try {
      const sanitized = this.helper.sanitizePayload(dto);
      if (sanitized.organizationId && sanitized.leaveTypeId) {
        await this.helper.ensureUniquePair(
          sanitized.organizationId,
          sanitized.leaveTypeId,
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
//   async bulkUpsert(
//   dto: BulkUpsertOrganizationLeaveTypeMappingDto,
// ): Promise<OrganizationLeaveTypeMapping[]> {
//   return await this.repo.manager.transaction(async (manager) => {
//     const upserts: OrganizationLeaveTypeMapping[] = [];
//     const pairSet = new Set<string>();

//     // 1️⃣ Sanitize all incoming entries
//     const sanitizedEntries = dto.entries.map((e) =>
//       this.helper.sanitizePayload(e),
//     );

//     // 2️⃣ Extract unique jobType IDs
//     const leaveTypeIds = Array.from(
//       new Set(sanitizedEntries.map((e) => e.leaveTypeId)),
//     );

//     // 3️⃣ Fetch existing mappings for relevant job types
//     const existingMappings = await manager.find(OrganizationLeaveTypeMapping, {
//       where: { leaveTypeId: In(leaveTypeIds) },
//     });

//     // 4️⃣ Convert existing records into fast lookup map
//     //     Key → "organizationId:jobTypeId"
//     const existingMap = new Map<string, OrganizationLeaveTypeMapping>();
//     for (const em of existingMappings) {
//       const key = `${em.organizationId}:${em.leaveTypeId}`;
//       existingMap.set(key, em);
//     }

//     // 5️⃣ Process payload entries
//     for (const entry of sanitizedEntries) {
//       const key = `${entry.organizationId}:${entry.leaveTypeId}`;

//       // 5.1 Check for duplicates inside payload
//       if (pairSet.has(key)) {
//         throw new ConflictException(
//           'Duplicate organization & job type combination in payload',
//         );
//       }
//       pairSet.add(key);

//       const existing = existingMap.get(key);

//       if (existing) {
//         // 5.2 Update existing record
//         existingMap.delete(key);

//         const merged = manager.merge(
//           OrganizationLeaveTypeMapping,
//           existing,
//           { ...entry, isActive: true },
//         );

//         upserts.push(await manager.save(merged));
//       } else {
//         // 5.3 Create new record
//         await this.helper.ensureUniquePair(entry.organizationId, entry.leaveTypeId);

//         const entity = manager.create(
//           OrganizationLeaveTypeMapping,
//           { ...entry, isActive: true },
//         );

//         upserts.push(await manager.save(entity));
//       }
//     }

//     // 6️⃣ Deactivate old mappings NOT present in the new payload
//     for (const leftover of existingMap.values()) {
//       leftover.isActive = false;
//       upserts.push(await manager.save(leftover));
//     }

//     // 7️⃣ Return all created/updated/deactivated items
//     return upserts;
//   });
// }

async bulkUpsert(
  dto: BulkUpsertOrganizationLeaveTypeMappingDto,
  manager?: EntityManager,  // <-- ADD THIS
): Promise<OrganizationLeaveTypeMapping[]> {

  // Use external transaction manager if provided,
  // otherwise fallback to repository manager.
  const db = manager ?? this.repo.manager;

  const upserts: OrganizationLeaveTypeMapping[] = [];
  const pairSet = new Set<string>();

  // 1️⃣ Sanitize payload
  const sanitizedEntries = dto.entries.map((e) =>
    this.helper.sanitizePayload(e),
  );

  // 2️⃣ Extract unique leave type IDs
  const leaveTypeIds = Array.from(
    new Set(sanitizedEntries.map((e) => e.leaveTypeId)),
  );

  // 3️⃣ Fetch existing mappings for these leave type IDs
  const existingMappings = await db.find(OrganizationLeaveTypeMapping, {
    where: { leaveTypeId: In(leaveTypeIds) },
  });

  // 4️⃣ Build lookup map
  const existingMap = new Map<string, OrganizationLeaveTypeMapping>();
  for (const em of existingMappings) {
    const key = `${em.organizationId}:${em.leaveTypeId}`;
    existingMap.set(key, em);
  }

  // 5️⃣ Process entries
  for (const entry of sanitizedEntries) {
    const key = `${entry.organizationId}:${entry.leaveTypeId}`;

    // 5.1 Detect duplicates inside payload
    if (pairSet.has(key)) {
      throw new ConflictException(
        'Duplicate organization & leave type combination in payload',
      );
    }
    pairSet.add(key);

    // 5.2 Existing record?
    const existing = existingMap.get(key);

    if (existing) {
      existingMap.delete(key);

      const merged = db.merge(
        OrganizationLeaveTypeMapping,
        existing,
        { ...entry, isActive: true },
      );

      upserts.push(await db.save(merged));

    } else {
      // 5.3 New record
      await this.helper.ensureUniquePair(
        entry.organizationId,
        entry.leaveTypeId,
      );

      const entity = db.create(OrganizationLeaveTypeMapping, {
        ...entry,
        isActive: true,
      });

      upserts.push(await db.save(entity));
    }
  }

  // 6️⃣ Deactivate leftover mappings
  for (const leftover of existingMap.values()) {
    leftover.isActive = false;
    upserts.push(await db.save(leftover));
  }

  // 7️⃣ Done
  return upserts;
}

}

