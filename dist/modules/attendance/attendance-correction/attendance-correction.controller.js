"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceCorrectionController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const attendance_correction_service_1 = require("./attendance-correction.service");
const create_attendance_correction_dto_1 = require("./dto/create-attendance-correction.dto");
const update_attendance_correction_dto_1 = require("./dto/update-attendance-correction.dto");
const submit_attendance_correction_dto_1 = require("./dto/submit-attendance-correction.dto");
const query_attendance_correction_dto_1 = require("./dto/query-attendance-correction.dto");
const review_attendance_correction_dto_1 = require("./dto/review-attendance-correction.dto");
const cancel_attendance_correction_dto_1 = require("./dto/cancel-attendance-correction.dto");
let AttendanceCorrectionController = class AttendanceCorrectionController {
    service;
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    findAll(query) {
        return this.service.findAll(query);
    }
    findOne(id) {
        return this.service.findOne(id);
    }
    update(id, dto) {
        return this.service.update(id, dto);
    }
    submit(id, dto) {
        return this.service.submit(id, dto);
    }
    review(id, dto) {
        return this.service.review(id, dto);
    }
    cancel(id, dto) {
        return this.service.cancel(id, dto);
    }
};
exports.AttendanceCorrectionController = AttendanceCorrectionController;
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_attendance_correction_dto_1.CreateAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./entities/attendance-correction.entity").AttendanceCorrection] }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_attendance_correction_dto_1.QueryAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    openapi.ApiResponse({ status: 200, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_attendance_correction_dto_1.UpdateAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(':id/submit'),
    openapi.ApiResponse({ status: 201, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, submit_attendance_correction_dto_1.SubmitAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "submit", null);
__decorate([
    (0, common_1.Post)(':id/review'),
    openapi.ApiResponse({ status: 201, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, review_attendance_correction_dto_1.ReviewAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "review", null);
__decorate([
    (0, common_1.Post)(':id/cancel'),
    openapi.ApiResponse({ status: 201, type: require("./entities/attendance-correction.entity").AttendanceCorrection }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, cancel_attendance_correction_dto_1.CancelAttendanceCorrectionDto]),
    __metadata("design:returntype", void 0)
], AttendanceCorrectionController.prototype, "cancel", null);
exports.AttendanceCorrectionController = AttendanceCorrectionController = __decorate([
    (0, common_1.Controller)('attendance/corrections'),
    __metadata("design:paramtypes", [attendance_correction_service_1.AttendanceCorrectionService])
], AttendanceCorrectionController);
//# sourceMappingURL=attendance-correction.controller.js.map