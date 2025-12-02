"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateExitProcessDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_exit_process_dto_1 = require("./create-exit-process.dto");
class UpdateExitProcessDto extends (0, mapped_types_1.PartialType)(create_exit_process_dto_1.CreateExitProcessDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateExitProcessDto = UpdateExitProcessDto;
//# sourceMappingURL=update-exit-process.dto.js.map