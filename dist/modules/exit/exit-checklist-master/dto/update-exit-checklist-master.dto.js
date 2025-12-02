"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateExitChecklistMasterDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_exit_checklist_master_dto_1 = require("./create-exit-checklist-master.dto");
class UpdateExitChecklistMasterDto extends (0, mapped_types_1.PartialType)(create_exit_checklist_master_dto_1.CreateExitChecklistMasterDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateExitChecklistMasterDto = UpdateExitChecklistMasterDto;
//# sourceMappingURL=update-exit-checklist-master.dto.js.map