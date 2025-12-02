"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationDesignationMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_designation_mapping_dto_1 = require("./create-organization-designation-mapping.dto");
class UpdateOrganizationDesignationMappingDto extends (0, mapped_types_1.PartialType)(create_organization_designation_mapping_dto_1.CreateOrganizationDesignationMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationDesignationMappingDto = UpdateOrganizationDesignationMappingDto;
//# sourceMappingURL=update-organization-designation-mapping.dto.js.map