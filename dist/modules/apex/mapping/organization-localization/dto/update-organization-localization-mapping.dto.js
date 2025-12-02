"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationLocalizationMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_localization_mapping_dto_1 = require("./create-organization-localization-mapping.dto");
class UpdateOrganizationLocalizationMappingDto extends (0, mapped_types_1.PartialType)(create_organization_localization_mapping_dto_1.CreateOrganizationLocalizationMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationLocalizationMappingDto = UpdateOrganizationLocalizationMappingDto;
//# sourceMappingURL=update-organization-localization-mapping.dto.js.map