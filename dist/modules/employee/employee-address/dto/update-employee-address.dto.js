"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeeAddressDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_address_dto_1 = require("./create-employee-address.dto");
class UpdateEmployeeAddressDto extends (0, mapped_types_1.PartialType)(create_employee_address_dto_1.CreateEmployeeAddressDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeeAddressDto = UpdateEmployeeAddressDto;
//# sourceMappingURL=update-employee-address.dto.js.map