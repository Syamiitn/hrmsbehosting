"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeePersonalDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_personal_details_dto_1 = require("./create-employee-personal-details.dto");
class UpdateEmployeePersonalDetailsDto extends (0, mapped_types_1.PartialType)(create_employee_personal_details_dto_1.CreateEmployeePersonalDetailsDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeePersonalDetailsDto = UpdateEmployeePersonalDetailsDto;
//# sourceMappingURL=update-employee-personal-details.dto.js.map