"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePayrollRunDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_payroll_run_dto_1 = require("./create-payroll-run.dto");
class UpdatePayrollRunDto extends (0, mapped_types_1.PartialType)(create_payroll_run_dto_1.CreatePayrollRunDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdatePayrollRunDto = UpdatePayrollRunDto;
//# sourceMappingURL=update-payroll-run.dto.js.map