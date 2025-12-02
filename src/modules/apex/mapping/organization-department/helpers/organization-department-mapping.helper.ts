import { ConflictException } from '@nestjs/common';
import {
  CreateOrganizationDepartmentMappingDto,
} from '../dto/create-organization-department-mapping.dto';
import {
  UpdateOrganizationDepartmentMappingDto,
} from '../dto/update-organization-department-mapping.dto';
import { Repository } from 'typeorm';
import { OrganizationDepartmentMapping } from '../entities/organization-department-mapping.entity';

export class OrganizationDepartmentMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationDepartmentMapping>,
  ) {}

  /**
   * Trims all string fields in the DTO
   */
  sanitizePayload<
    T extends
      | CreateOrganizationDepartmentMappingDto
      | UpdateOrganizationDepartmentMappingDto,
  >(dto: T): T {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(dto)) {
      sanitized[key] =
        typeof value === 'string' ? value.trim() : value;
    }
    return sanitized;
  }

  /**
   * Ensures organizationId + departmentId pair is unique
   */
  async ensureUniquePair(
    organizationId?: string,
    departmentId?: string,
    excludeId?: string,
  ): Promise<void> {
    if (!organizationId || !departmentId) return;

    const existing = await this.repo.findOne({
      where: { organizationId, departmentId },
    });

    if (existing && existing.id !== excludeId) {
      throw new ConflictException(
        'Organization already mapped to this department',
      );
    }
  }
}
