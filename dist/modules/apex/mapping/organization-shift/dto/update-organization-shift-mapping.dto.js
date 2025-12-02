"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationShiftMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_shift_mapping_dto_1 = require("./create-organization-shift-mapping.dto");
class UpdateOrganizationShiftMappingDto extends (0, mapped_types_1.PartialType)(create_organization_shift_mapping_dto_1.CreateOrganizationShiftMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationShiftMappingDto = UpdateOrganizationShiftMappingDto;
//# sourceMappingURL=update-organization-shift-mapping.dto.js.map