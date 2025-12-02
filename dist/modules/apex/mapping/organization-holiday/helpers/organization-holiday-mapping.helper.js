"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationHolidayMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationHolidayMappingHelper {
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
    async ensureUniquePair(organizationId, holidayId, excludeId) {
        if (!organizationId || !holidayId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, holidayId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this holiday');
        }
    }
}
exports.OrganizationHolidayMappingHelper = OrganizationHolidayMappingHelper;
//# sourceMappingURL=organization-holiday-mapping.helper.js.map