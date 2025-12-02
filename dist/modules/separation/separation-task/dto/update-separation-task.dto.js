"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeparationTaskDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_separation_task_dto_1 = require("./create-separation-task.dto");
class UpdateSeparationTaskDto extends (0, mapped_types_1.PartialType)(create_separation_task_dto_1.CreateSeparationTaskDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateSeparationTaskDto = UpdateSeparationTaskDto;
//# sourceMappingURL=update-separation-task.dto.js.map