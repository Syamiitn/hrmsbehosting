import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { OrganizationDesignationMapping } from '../entities/organization-designation-mapping.entity';
import { CreateOrganizationDesignationMappingDto } from '../dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from '../dto/update-organization-designation-mapping.dto';


export class OrganizationDesignationMappingHelper {
  constructor(
    private readonly repo: Repository<OrganizationDesignationMapping>,
  ) {}

  /**
   * Trims all string fields in the DTO
   */
  sanitizePayload<
    T extends
      | CreateOrganizationDesignationMappingDto
      | UpdateOrganizationDesignationMappingDto,
  >(dto: T): T {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(dto)) {
      if (typeof value === 'string') {
        sanitized[key] = value.trim();
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  }

  /**
   * Ensures organizationId + departmentId pair is unique
   */
  
  
    async ensureUniquePair(
      organizationId?: string,
      designationId?: string,
      excludeId?: string,
    ) {
      if (!organizationId || !designationId) return;
      const existing = await this.repo.findOne({
        where: { organizationId, designationId },
      });
      if (existing && existing.id !== excludeId) {
        throw new ConflictException(
          'Organization already mapped to this designation',
        );
      }
    }
}
