"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationLeaveTypeMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationLeaveTypeMappingHelper {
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
    async ensureUniquePair(organizationId, leaveTypeId, excludeId) {
        if (!organizationId || !leaveTypeId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, leaveTypeId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this job type');
        }
    }
}
exports.OrganizationLeaveTypeMappingHelper = OrganizationLeaveTypeMappingHelper;
//# sourceMappingURL=organization-leave-type-mapping.helper.js.map