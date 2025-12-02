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
exports.EmployeeEventsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const employee_events_service_1 = require("./employee-events.service");
let EmployeeEventsController = class EmployeeEventsController {
    eventsService;
    constructor(eventsService) {
        this.eventsService = eventsService;
    }
    async getUpcoming(days) {
        const range = days ? Number(days) : undefined;
        return this.eventsService.getUpcomingEvents(range);
    }
};
exports.EmployeeEventsController = EmployeeEventsController;
__decorate([
    (0, common_1.Get)('upcoming'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Query)('days')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeeEventsController.prototype, "getUpcoming", null);
exports.EmployeeEventsController = EmployeeEventsController = __decorate([
    (0, common_1.Controller)('employee-events'),
    __metadata("design:paramtypes", [employee_events_service_1.EmployeeEventsService])
], EmployeeEventsController);
//# sourceMappingURL=employee-events.controller.js.map