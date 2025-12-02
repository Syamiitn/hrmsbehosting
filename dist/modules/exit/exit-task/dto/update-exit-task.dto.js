"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateExitTaskDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_exit_task_dto_1 = require("./create-exit-task.dto");
class UpdateExitTaskDto extends (0, mapped_types_1.PartialType)(create_exit_task_dto_1.CreateExitTaskDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateExitTaskDto = UpdateExitTaskDto;
//# sourceMappingURL=update-exit-task.dto.js.map