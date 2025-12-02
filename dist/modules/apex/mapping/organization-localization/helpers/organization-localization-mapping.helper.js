"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationLocalizationMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationLocalizationMappingHelper {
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
    async ensureUniquePair(organizationId, localizationId, excludeId) {
        if (!organizationId || !localizationId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, localizationId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this localization');
        }
    }
}
exports.OrganizationLocalizationMappingHelper = OrganizationLocalizationMappingHelper;
//# sourceMappingURL=organization-localization-mapping.helper.js.map