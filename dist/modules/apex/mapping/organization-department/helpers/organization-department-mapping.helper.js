"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrganizationDepartmentMappingHelper = void 0;
const common_1 = require("@nestjs/common");
class OrganizationDepartmentMappingHelper {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    sanitizePayload(dto) {
        const sanitized = {};
        for (const [key, value] of Object.entries(dto)) {
            sanitized[key] =
                typeof value === 'string' ? value.trim() : value;
        }
        return sanitized;
    }
    async ensureUniquePair(organizationId, departmentId, excludeId) {
        if (!organizationId || !departmentId)
            return;
        const existing = await this.repo.findOne({
            where: { organizationId, departmentId },
        });
        if (existing && existing.id !== excludeId) {
            throw new common_1.ConflictException('Organization already mapped to this department');
        }
    }
}
exports.OrganizationDepartmentMappingHelper = OrganizationDepartmentMappingHelper;
//# sourceMappingURL=organization-department-mapping.helper.js.map