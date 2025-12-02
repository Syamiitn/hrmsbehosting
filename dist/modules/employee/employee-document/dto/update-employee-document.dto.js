"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEmployeeDocumentDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_employee_document_dto_1 = require("./create-employee-document.dto");
class UpdateEmployeeDocumentDto extends (0, mapped_types_1.PartialType)(create_employee_document_dto_1.CreateEmployeeDocumentDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateEmployeeDocumentDto = UpdateEmployeeDocumentDto;
//# sourceMappingURL=update-employee-document.dto.js.map