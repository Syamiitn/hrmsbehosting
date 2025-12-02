"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeeBankAccountDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_bank_account_dto_1 = require("./create-employee-bank-account.dto");
class UpdateEmployeeBankAccountDto extends (0, mapped_types_1.PartialType)(create_employee_bank_account_dto_1.CreateEmployeeBankAccountDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeeBankAccountDto = UpdateEmployeeBankAccountDto;
//# sourceMappingURL=update-employee-bank-account.dto.js.map