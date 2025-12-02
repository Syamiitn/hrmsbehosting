"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAttendanceSyncDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_attendance_sync_dto_1 = require("./create-attendance-sync.dto");
class UpdateAttendanceSyncDto extends (0, mapped_types_1.PartialType)(create_attendance_sync_dto_1.CreateAttendanceSyncDto) {
}
exports.UpdateAttendanceSyncDto = UpdateAttendanceSyncDto;
//# sourceMappingURL=update-attendance-sync.js.map