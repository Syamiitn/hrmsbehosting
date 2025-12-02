"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateLeaveAssignmentDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_leave_assignment_dto_1 = require("./create-leave-assignment.dto");
class UpdateLeaveAssignmentDto extends (0, mapped_types_1.PartialType)(create_leave_assignment_dto_1.CreateLeaveAssignmentDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateLeaveAssignmentDto = UpdateLeaveAssignmentDto;
//# sourceMappingURL=update-leave-assignment.dto.js.map