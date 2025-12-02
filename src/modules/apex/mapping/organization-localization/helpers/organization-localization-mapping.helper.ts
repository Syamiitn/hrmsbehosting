import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationLocalizationMapping } from '../entities/organization-localization-mapping.entity';
import { CreateOrganizationLocalizationMappingDto } from '../dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from '../dto/update-organization-localization-mapping.dto';

type MutableDto =
  | CreateOrganizationLocalizationMappingDto
  | UpdateOrganizationLocalizationMappingDto;

export class OrganizationLocalizationMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationLocalizationMapping>,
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
    localizationId?: string,
    excludeId?: string,
  ) {
    if (!organizationId || !localizationId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, localizationId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this localization',
      );
    }
  }
}

