"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAttendanceDayDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_attendance_day_dto_1 = require("./create-attendance-day.dto");
class UpdateAttendanceDayDto extends (0, mapped_types_1.PartialType)(create_attendance_day_dto_1.CreateAttendanceDayDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateAttendanceDayDto = UpdateAttendanceDayDto;
//# sourceMappingURL=update-attendance-day.dto.js.map