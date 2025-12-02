"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeeSalaryDetailsDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_salary_details_dto_1 = require("./create-employee-salary-details.dto");
class UpdateEmployeeSalaryDetailsDto extends (0, mapped_types_1.PartialType)(create_employee_salary_details_dto_1.CreateEmployeeSalaryDetailsDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeeSalaryDetailsDto = UpdateEmployeeSalaryDetailsDto;
//# sourceMappingURL=update-employee-salary-details.dto.js.map