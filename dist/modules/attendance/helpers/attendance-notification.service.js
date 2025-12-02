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
var AttendanceNotificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceNotificationService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const notify_attendance_issue_dto_1 = require("../attendance-dashboard/dto/notify-attendance-issue.dto");
let AttendanceNotificationService = AttendanceNotificationService_1 = class AttendanceNotificationService {
    eventEmitter;
    logger = new common_1.Logger(AttendanceNotificationService_1.name);
    constructor(eventEmitter) {
        this.eventEmitter = eventEmitter;
    }
    async dispatch(payload) {
        this.eventEmitter.emit('attendance.notification', payload);
        this.logger.debug(`Attendance notification queued for ${payload.employeeId} via ${payload.channel}`);
    }
    async notifyLateComer(payload) {
        await this.dispatch({ ...payload, type: notify_attendance_issue_dto_1.AttendanceNotificationType.LATE });
    }
    async notifyFrequentLeave(payload) {
        await this.dispatch({ ...payload, type: notify_attendance_issue_dto_1.AttendanceNotificationType.LEAVE });
    }
};
exports.AttendanceNotificationService = AttendanceNotificationService;
exports.AttendanceNotificationService = AttendanceNotificationService = AttendanceNotificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2])
], AttendanceNotificationService);
//# sourceMappingURL=attendance-notification.service.js.map