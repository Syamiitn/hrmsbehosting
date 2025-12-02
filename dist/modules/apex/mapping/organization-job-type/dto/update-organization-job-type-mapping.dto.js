"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrganizationJobTypeMappingDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_organization_job_type_mapping_dto_1 = require("./create-organization-job-type-mapping.dto");
class UpdateOrganizationJobTypeMappingDto extends (0, mapped_types_1.PartialType)(create_organization_job_type_mapping_dto_1.CreateOrganizationJobTypeMappingDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateOrganizationJobTypeMappingDto = UpdateOrganizationJobTypeMappingDto;
//# sourceMappingURL=update-organization-job-type-mapping.dto.js.map