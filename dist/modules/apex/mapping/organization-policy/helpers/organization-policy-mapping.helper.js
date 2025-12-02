"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationPolicyMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationPolicyMappingHelper {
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
    async ensureUniquePair(organizationId, policyId, excludeId) {
        if (!organizationId || !policyId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, policyId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this policy');
        }
    }
}
exports.OrganizationPolicyMappingHelper = OrganizationPolicyMappingHelper;
//# sourceMappingURL=organization-policy-mapping.helper.js.map