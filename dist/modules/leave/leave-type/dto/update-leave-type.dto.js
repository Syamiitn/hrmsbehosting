"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateLeaveTypeDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_leave_type_dto_1 = require("./create-leave-type.dto");
class UpdateLeaveTypeDto extends (0, mapped_types_1.PartialType)(create_leave_type_dto_1.CreateLeaveTypeDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateLeaveTypeDto = UpdateLeaveTypeDto;
//# sourceMappingURL=update-leave-type.dto.js.map