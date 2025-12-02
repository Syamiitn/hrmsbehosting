"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAttendanceTimeEntryDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_attendance_time_entry_dto_1 = require("./create-attendance-time-entry.dto");
class UpdateAttendanceTimeEntryDto extends (0, mapped_types_1.PartialType)(create_attendance_time_entry_dto_1.CreateAttendanceTimeEntryDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateAttendanceTimeEntryDto = UpdateAttendanceTimeEntryDto;
//# sourceMappingURL=update-attendance-time-entry.dto.js.map