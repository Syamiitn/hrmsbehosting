"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaveModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const leave_type_controller_1 = require("./leave-type/leave-type.controller");
const leave_type_service_1 = require("./leave-type/leave-type.service");
const leave_type_entity_1 = require("./leave-type/entities/leave-type.entity");
const leave_request_entity_1 = require("./leave-request/entities/leave-request.entity");
const leave_allocation_entity_1 = require("./leave-allocation/entities/leave-allocation.entity");
const leave_assignment_entity_1 = require("./leave-assignment/entities/leave-assignment.entity");
const leave_request_controller_1 = require("./leave-request/leave-request.controller");
const leave_allocation_controller_1 = require("./leave-allocation/leave-allocation.controller");
const leave_assignment_controller_1 = require("./leave-assignment/leave-assignment.controller");
const leave_request_service_1 = require("./leave-request/leave-request.service");
const leave_allocation_service_1 = require("./leave-allocation/leave-allocation.service");
const leave_assignment_service_1 = require("./leave-assignment/leave-assignment.service");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
const leave_balance_entity_1 = require("./leave-balance/entities/leave-balance.entity");
const leave_balance_service_1 = require("./leave-balance/leave-balance.service");
const leave_balance_controller_1 = require("./leave-balance/leave-balance.controller");
const overlap_resolver_service_1 = require("./leave-request/overlap/overlap-resolver.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const leave_balance_listener_1 = require("./leave-balance/listeners/leave-balance.listener");
const employee_job_details_entity_1 = require("../employee/employee-job-details/entities/employee-job-details.entity");
const organization_leave_type_mapping_service_1 = require("../apex/mapping/organization-leave-type/organization-leave-type-mapping.service");
const organization_leave_type_mapping_entity_1 = require("../apex/mapping/organization-leave-type/entities/organization-leave-type-mapping-entity");
let LeaveModule = class LeaveModule {
};
exports.LeaveModule = LeaveModule;
exports.LeaveModule = LeaveModule = __decorate([
    (0, common_1.Module)({
        imports: [
            event_emitter_1.EventEmitterModule,
            typeorm_1.TypeOrmModule.forFeature([
                leave_type_entity_1.LeaveType,
                leave_request_entity_1.LeaveRequest,
                leave_allocation_entity_1.LeaveAllocation,
                leave_assignment_entity_1.LeaveAssignment,
                leave_balance_entity_1.LeaveBalance,
                employee_entity_1.Employee,
                employee_job_details_entity_1.EmployeeJobDetails,
                organization_leave_type_mapping_entity_1.OrganizationLeaveTypeMapping
            ]),
        ],
        controllers: [
            leave_type_controller_1.LeaveTypeController,
            leave_request_controller_1.LeaveRequestController,
            leave_allocation_controller_1.LeaveAllocationController,
            leave_assignment_controller_1.LeaveAssignmentController,
            leave_balance_controller_1.LeaveBalanceController
        ],
        providers: [
            leave_type_service_1.LeaveTypeService,
            leave_request_service_1.LeaveRequestService,
            leave_allocation_service_1.LeaveAllocationService,
            leave_assignment_service_1.LeaveAssignmentService,
            leave_balance_service_1.LeaveBalanceService,
            leave_balance_listener_1.LeaveBalanceListener,
            organization_leave_type_mapping_service_1.OrganizationLeaveTypeMappingService,
            overlap_resolver_service_1.OverlapResolverService
        ],
        exports: [typeorm_1.TypeOrmModule, organization_leave_type_mapping_service_1.OrganizationLeaveTypeMappingService],
    })
], LeaveModule);
//# sourceMappingURL=leave.module.js.map