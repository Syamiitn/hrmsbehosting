"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationHolidayMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_holiday_mapping_dto_1 = require("./create-organization-holiday-mapping.dto");
class UpdateOrganizationHolidayMappingDto extends (0, mapped_types_1.PartialType)(create_organization_holiday_mapping_dto_1.CreateOrganizationHolidayMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationHolidayMappingDto = UpdateOrganizationHolidayMappingDto;
//# sourceMappingURL=update-organization-holiday-mapping.dto.js.map