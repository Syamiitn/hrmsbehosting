"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationLeaveTypeMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_leave_type_mapping_dto_1 = require("./create-organization-leave-type-mapping.dto");
class UpdateOrganizationLeaveTypeMappingDto extends (0, mapped_types_1.PartialType)(create_organization_leave_type_mapping_dto_1.CreateOrganizationLeaveTypeMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationLeaveTypeMappingDto = UpdateOrganizationLeaveTypeMappingDto;
//# sourceMappingURL=update-organization-leave-type-mapping.dto.js.map