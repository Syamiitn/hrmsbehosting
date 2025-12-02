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
exports.AttendanceDashboardController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const attendance_dashboard_service_1 = require("./attendance-dashboard.service");
const employee_dashboard_query_dto_1 = require("./dto/employee-dashboard-query.dto");
const manager_dashboard_query_dto_1 = require("./dto/manager-dashboard-query.dto");
const hr_dashboard_query_dto_1 = require("./dto/hr-dashboard-query.dto");
const notify_attendance_issue_dto_1 = require("./dto/notify-attendance-issue.dto");
const late_arrivals_email_trigger_dto_1 = require("./dto/late-arrivals-email-trigger.dto");
let AttendanceDashboardController = class AttendanceDashboardController {
    service;
    constructor(service) {
        this.service = service;
    }
    getEmployeeDashboard(query) {
        return this.service.getEmployeeDashboard(query);
    }
    getManagerDashboard(query) {
        return this.service.getManagerDashboard(query);
    }
    getHrDashboard(query) {
        return this.service.getHrAnalytics(query);
    }
    triggerNotification(dto) {
        return this.service.triggerAttendanceNotification(dto);
    }
    triggerEmail(dto) {
        return this.service.triggerLateComersEmail(dto);
    }
};
exports.AttendanceDashboardController = AttendanceDashboardController;
__decorate([
    (0, common_1.Get)('employee'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [employee_dashboard_query_dto_1.EmployeeAttendanceDashboardQueryDto]),
    __metadata("design:returntype", Promise)
], AttendanceDashboardController.prototype, "getEmployeeDashboard", null);
__decorate([
    (0, common_1.Get)('manager'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [manager_dashboard_query_dto_1.ManagerAttendanceDashboardQueryDto]),
    __metadata("design:returntype", Promise)
], AttendanceDashboardController.prototype, "getManagerDashboard", null);
__decorate([
    (0, common_1.Get)('hr'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [hr_dashboard_query_dto_1.HrAttendanceDashboardQueryDto]),
    __metadata("design:returntype", Promise)
], AttendanceDashboardController.prototype, "getHrDashboard", null);
__decorate([
    (0, common_1.Post)('hr/notify'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [notify_attendance_issue_dto_1.NotifyAttendanceIssueDto]),
    __metadata("design:returntype", Promise)
], AttendanceDashboardController.prototype, "triggerNotification", null);
__decorate([
    (0, common_1.Post)('hr/triggerEmail'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [late_arrivals_email_trigger_dto_1.EmailTriggerDto]),
    __metadata("design:returntype", Promise)
], AttendanceDashboardController.prototype, "triggerEmail", null);
exports.AttendanceDashboardController = AttendanceDashboardController = __decorate([
    (0, common_1.Controller)('attendance/dashboard'),
    __metadata("design:paramtypes", [attendance_dashboard_service_1.AttendanceDashboardService])
], AttendanceDashboardController);
//# sourceMappingURL=attendance-dashboard.controller.js.map