"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationDepartmentMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_department_mapping_dto_1 = require("./create-organization-department-mapping.dto");
class UpdateOrganizationDepartmentMappingDto extends (0, mapped_types_1.PartialType)(create_organization_department_mapping_dto_1.CreateOrganizationDepartmentMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationDepartmentMappingDto = UpdateOrganizationDepartmentMappingDto;
//# sourceMappingURL=update-organization-department-mapping.dto.js.map