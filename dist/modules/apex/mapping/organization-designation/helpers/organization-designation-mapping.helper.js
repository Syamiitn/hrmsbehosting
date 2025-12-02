"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationDesignationMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationDesignationMappingHelper {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    sanitizePayload(dto) {
        const sanitized = {};
        for (const [key, value] of Object.entries(dto)) {
            if (typeof value === 'string') {
                sanitized[key] = value.trim();
            }
            else {
                sanitized[key] = value;
            }
        }
        return sanitized;
    }
    async ensureUniquePair(organizationId, designationId, excludeId) {
        if (!organizationId || !designationId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, designationId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this designation');
        }
    }
}
exports.OrganizationDesignationMappingHelper = OrganizationDesignationMappingHelper;
//# sourceMappingURL=organization-designation-mapping.helper.js.map