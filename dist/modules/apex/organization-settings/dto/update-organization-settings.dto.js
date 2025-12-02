"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationSettingsDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_settings_dto_1 = require("./create-organization-settings.dto");
class UpdateOrganizationSettingsDto extends (0, mapped_types_1.PartialType)(create_organization_settings_dto_1.CreateOrganizationSettingsDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationSettingsDto = UpdateOrganizationSettingsDto;
//# sourceMappingURL=update-organization-settings.dto.js.map