"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationPolicyMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_policy_mapping_dto_1 = require("./create-organization-policy-mapping.dto");
class UpdateOrganizationPolicyMappingDto extends (0, mapped_types_1.PartialType)(create_organization_policy_mapping_dto_1.CreateOrganizationPolicyMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationPolicyMappingDto = UpdateOrganizationPolicyMappingDto;
//# sourceMappingURL=update-organization-policy-mapping.dto.js.map