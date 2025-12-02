"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAttendanceCorrectionDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_attendance_correction_dto_1 = require("./create-attendance-correction.dto");
class UpdateAttendanceCorrectionDto extends (0, mapped_types_1.PartialType)(create_attendance_correction_dto_1.CreateAttendanceCorrectionDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateAttendanceCorrectionDto = UpdateAttendanceCorrectionDto;
//# sourceMappingURL=update-attendance-correction.dto.js.map