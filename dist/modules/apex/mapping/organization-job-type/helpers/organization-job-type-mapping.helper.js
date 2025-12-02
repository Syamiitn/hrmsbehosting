"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationJobTypeMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationJobTypeMappingHelper {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    sanitizePayload(dto) {
        const sanitized = {};
        for (const [key, value] of Object.entries(dto ?? {})) {
            sanitized[key] =
                typeof value === 'string' ? value.trim() : value;
        }
        return sanitized;
    }
    async ensureUniquePair(organizationId, jobTypeId, excludeId) {
        if (!organizationId || !jobTypeId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, jobTypeId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this job type');
        }
    }
}
exports.OrganizationJobTypeMappingHelper = OrganizationJobTypeMappingHelper;
//# sourceMappingURL=organization-job-type-mapping.helper.js.map