import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationLeaveTypeMapping } from '../entities/organization-leave-type-mapping-entity';
import { CreateOrganizationLeaveTypeMappingDto } from '../dto/create-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from '../dto/update-organization-leave-type-mapping.dto';

type MutableDto =
  | CreateOrganizationLeaveTypeMappingDto
  | UpdateOrganizationLeaveTypeMappingDto;

export class OrganizationLeaveTypeMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationLeaveTypeMapping>,
  ) {}

  sanitizePayload<T extends MutableDto>(dto: T): T {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(dto ?? {})) {
      sanitized[key] =
        typeof value === 'string' ? value.trim() : (value as unknown);
    }
    return sanitized;
  }

  async ensureUniquePair(
    organizationId?: string,
    leaveTypeId?: string,
    excludeId?: string,
  ) {
    if (!organizationId || !leaveTypeId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, leaveTypeId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this job type',
      );
    }
  }
}

