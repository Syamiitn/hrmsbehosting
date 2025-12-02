"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePayrollRunItemBreakupDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_payroll_run_item_breakup_dto_1 = require("./create-payroll-run-item-breakup.dto");
class UpdatePayrollRunItemBreakupDto extends (0, mapped_types_1.PartialType)(create_payroll_run_item_breakup_dto_1.CreatePayrollRunItemBreakupDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdatePayrollRunItemBreakupDto = UpdatePayrollRunItemBreakupDto;
//# sourceMappingURL=update-payroll-run-item-breakup.dto.js.map