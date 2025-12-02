"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttendanceModule = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const typeorm_1 = require("@nestjs/typeorm");
const attendance_day_controller_1 = require("./attendance-day/attendance-day.controller");
const attendance_day_service_1 = require("./attendance-day/attendance-day.service");
const attendance_day_entity_1 = require("./attendance-day/entities/attendance-day.entity");
const attendance_time_entry_entity_1 = require("./attendance-time-entry/entities/attendance-time-entry.entity");
const attendance_time_entry_controller_1 = require("./attendance-time-entry/attendance-time-entry.controller");
const attendance_time_entry_service_1 = require("./attendance-time-entry/attendance-time-entry.service");
const attendance_correction_entity_1 = require("./attendance-correction/entities/attendance-correction.entity");
const attendance_correction_controller_1 = require("./attendance-correction/attendance-correction.controller");
const attendance_correction_service_1 = require("./attendance-correction/attendance-correction.service");
const attendance_dashboard_controller_1 = require("./attendance-dashboard/attendance-dashboard.controller");
const attendance_dashboard_service_1 = require("./attendance-dashboard/attendance-dashboard.service");
const attendance_notification_service_1 = require("./helpers/attendance-notification.service");
const employee_job_details_entity_1 = require("../employee/employee-job-details/entities/employee-job-details.entity");
const config_1 = require("@nestjs/config");
const leave_request_entity_1 = require("../leave/leave-request/entities/leave-request.entity");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
const attendance_email_service_1 = require("./helpers/attendance-email-service");
let AttendanceModule = class AttendanceModule {
};
exports.AttendanceModule = AttendanceModule;
exports.AttendanceModule = AttendanceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            event_emitter_1.EventEmitterModule,
            typeorm_1.TypeOrmModule.forFeature([
                attendance_day_entity_1.AttendanceDay,
                attendance_time_entry_entity_1.AttendanceTimeEntry,
                attendance_correction_entity_1.AttendanceCorrection,
                employee_job_details_entity_1.EmployeeJobDetails,
                leave_request_entity_1.LeaveRequest,
                employee_entity_1.Employee
            ]),
        ],
        controllers: [
            attendance_day_controller_1.AttendanceDayController,
            attendance_time_entry_controller_1.AttendanceTimeEntryController,
            attendance_correction_controller_1.AttendanceCorrectionController,
            attendance_dashboard_controller_1.AttendanceDashboardController,
        ],
        providers: [
            attendance_day_service_1.AttendanceDayService,
            attendance_time_entry_service_1.AttendanceTimeEntryService,
            attendance_correction_service_1.AttendanceCorrectionService,
            attendance_dashboard_service_1.AttendanceDashboardService,
            attendance_notification_service_1.AttendanceNotificationService,
            attendance_email_service_1.MailService
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], AttendanceModule);
//# sourceMappingURL=attendance.module.js.map