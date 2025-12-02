import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationShiftMapping } from '../entities/organization-shift-mapping.entity';
import { CreateOrganizationShiftMappingDto } from '../dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from '../dto/update-organization-shift-mapping.dto';

type MutableDto =
  | CreateOrganizationShiftMappingDto
  | UpdateOrganizationShiftMappingDto;

export class OrganizationShiftMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationShiftMapping>,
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
    shiftId?: string,
    excludeId?: string,
  ) {
    if (!organizationId || !shiftId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, shiftId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this shift',
      );
    }
  }
}

