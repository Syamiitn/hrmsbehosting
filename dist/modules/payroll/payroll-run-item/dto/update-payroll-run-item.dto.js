"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePayrollRunItemDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_payroll_run_item_dto_1 = require("./create-payroll-run-item.dto");
class UpdatePayrollRunItemDto extends (0, mapped_types_1.PartialType)(create_payroll_run_item_dto_1.CreatePayrollRunItemDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdatePayrollRunItemDto = UpdatePayrollRunItemDto;
//# sourceMappingURL=update-payroll-run-item.dto.js.map