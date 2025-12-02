"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationShiftMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationShiftMappingHelper {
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
    async ensureUniquePair(organizationId, shiftId, excludeId) {
        if (!organizationId || !shiftId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, shiftId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this shift');
        }
    }
}
exports.OrganizationShiftMappingHelper = OrganizationShiftMappingHelper;
//# sourceMappingURL=organization-shift-mapping.helper.js.map