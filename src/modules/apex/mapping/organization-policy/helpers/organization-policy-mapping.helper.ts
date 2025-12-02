import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationPolicyMapping } from '../entities/organization-policy-mapping.entity';
import { CreateOrganizationPolicyMappingDto } from '../dto/create-organization-policy-mapping.dto';
import { UpdateOrganizationPolicyMappingDto } from '../dto/update-organization-policy-mapping.dto';

type MutableDto =
  | CreateOrganizationPolicyMappingDto
  | UpdateOrganizationPolicyMappingDto;

export class OrganizationPolicyMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationPolicyMapping>,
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
    policyId?: string,
    excludeId?: string,
  ) {
    if (!organizationId || !policyId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, policyId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this policy',
      );
    }
  }
}

