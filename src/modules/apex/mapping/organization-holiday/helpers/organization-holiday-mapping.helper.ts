import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationHolidayMapping } from '../entities/organization-holiday-mapping.entity';
import { CreateOrganizationHolidayMappingDto } from '../dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from '../dto/update-organization-holiday-mapping.dto';

type MutableDto =
  | CreateOrganizationHolidayMappingDto
  | UpdateOrganizationHolidayMappingDto;

export class OrganizationHolidayMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationHolidayMapping>,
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
    holidayId?: string,
    excludeId?: string,
  ): Promise<void> {
    if (!organizationId || !holidayId) return;
    const existing = await this.repo.findOne({
      where: { organizationId, holidayId },
    });
    if (existing && existing.id !== excludeId) {
      throw new ConflictException('Organization already mapped to this holiday');
    }
  }
}

