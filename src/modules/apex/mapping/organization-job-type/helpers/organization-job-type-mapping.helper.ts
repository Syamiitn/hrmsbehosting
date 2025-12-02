import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationJobTypeMapping } from '../entities/organization-job-type-mapping.entity';
import { CreateOrganizationJobTypeMappingDto } from '../dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from '../dto/update-organization-job-type-mapping.dto';

type MutableDto =
  | CreateOrganizationJobTypeMappingDto
  | UpdateOrganizationJobTypeMappingDto;

export class OrganizationJobTypeMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationJobTypeMapping>,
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
    jobTypeId?: string,
    excludeId?: string,
  ) {
    if (!organizationId || !jobTypeId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, jobTypeId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this job type',
      );
    }
  }
}

