"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeeStatutoryIdDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_statutory_id_dto_1 = require("./create-employee-statutory-id.dto");
class UpdateEmployeeStatutoryIdDto extends (0, mapped_types_1.PartialType)(create_employee_statutory_id_dto_1.CreateEmployeeStatutoryIdDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeeStatutoryIdDto = UpdateEmployeeStatutoryIdDto;
//# sourceMappingURL=update-employee-statutory-id.dto.js.map