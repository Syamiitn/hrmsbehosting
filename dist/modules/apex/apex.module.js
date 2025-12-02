"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApexModule = void 0;
const common_1 = require("@nestjs/common");
const roles_guard_1 = require("../../common/guards/roles.guard");
const typeorm_1 = require("@nestjs/typeorm");
const department_controller_1 = require("./department/department.controller");
const department_service_1 = require("./department/department.service");
const department_entity_1 = require("./department/entities/department.entity");
const designation_entity_1 = require("./designation/entities/designation.entity");
const holiday_entity_1 = require("./holiday/entities/holiday.entity");
const shift_entity_1 = require("./shift/entities/shift.entity");
const user_entity_1 = require("./user/entities/user.entity");
const role_entity_1 = require("./role/entities/role.entity");
const calendar_entity_1 = require("./calendar/entities/calendar.entity");
const audit_log_entity_1 = require("./audit-log/entities/audit-log.entity");
const audit_log_controller_1 = require("./audit-log/audit-log.controller");
const calendar_controller_1 = require("./calendar/calendar.controller");
const designation_controller_1 = require("./designation/designation.controller");
const holiday_controller_1 = require("./holiday/holiday.controller");
const shift_controller_1 = require("./shift/shift.controller");
const user_controller_1 = require("./user/user.controller");
const role_controller_1 = require("./role/role.controller");
const role_service_1 = require("./role/role.service");
const user_service_1 = require("./user/user.service");
const shift_service_1 = require("./shift/shift.service");
const holiday_service_1 = require("./holiday/holiday.service");
const designation_service_1 = require("./designation/designation.service");
const calendar_service_1 = require("./calendar/calendar.service");
const audit_log_service_1 = require("./audit-log/audit-log.service");
const location_entity_1 = require("./location/entities/location.entity");
const location_controller_1 = require("./location/location.controller");
const location_service_1 = require("./location/location.service");
const organization_entity_1 = require("./organization/entities/organization.entity");
const organization_controller_1 = require("./organization/organization.controller");
const organization_service_1 = require("./organization/organization.service");
const organization_settings_entity_1 = require("./organization-settings/entities/organization-settings.entity");
const organization_settings_controller_1 = require("./organization-settings/organization-settings.controller");
const organization_settings_service_1 = require("./organization-settings/organization-settings.service");
const policy_entity_1 = require("./policy/entities/policy.entity");
const policy_controller_1 = require("./policy/policy.controller");
const policy_service_1 = require("./policy/policy.service");
const employee_entity_1 = require("../employee/employee/entities/employee.entity");
const job_type_entity_1 = require("./job-type/entities/job-type.entity");
const job_type_controller_1 = require("./job-type/job-type.controller");
const job_type_service_1 = require("./job-type/job-type.service");
const localization_entity_1 = require("./localization/entities/localization.entity");
const localization_controller_1 = require("./localization/localization.controller");
const localization_service_1 = require("./localization/localization.service");
const category_entity_1 = require("./categories/entities/category.entity");
const category_controller_1 = require("./categories/category.controller");
const category_service_1 = require("./categories/category.service");
const organization_department_mapping_entity_1 = require("./mapping/organization-department/entities/organization-department-mapping.entity");
const organization_department_mapping_controller_1 = require("./mapping/organization-department/organization-department-mapping.controller");
const organization_department_mapping_service_1 = require("./mapping/organization-department/organization-department-mapping.service");
const organization_designation_mapping_entity_1 = require("./mapping/organization-designation/entities/organization-designation-mapping.entity");
const organization_designation_mapping_controller_1 = require("./mapping/organization-designation/organization-designation-mapping.controller");
const organization_designation_mapping_service_1 = require("./mapping/organization-designation/organization-designation-mapping.service");
const organization_holiday_mapping_entity_1 = require("./mapping/organization-holiday/entities/organization-holiday-mapping.entity");
const organization_holiday_mapping_controller_1 = require("./mapping/organization-holiday/organization-holiday-mapping.controller");
const organization_holiday_mapping_service_1 = require("./mapping/organization-holiday/organization-holiday-mapping.service");
const organization_job_type_mapping_entity_1 = require("./mapping/organization-job-type/entities/organization-job-type-mapping.entity");
const organization_job_type_mapping_controller_1 = require("./mapping/organization-job-type/organization-job-type-mapping.controller");
const organization_job_type_mapping_service_1 = require("./mapping/organization-job-type/organization-job-type-mapping.service");
const organization_shift_mapping_entity_1 = require("./mapping/organization-shift/entities/organization-shift-mapping.entity");
const organization_shift_mapping_controller_1 = require("./mapping/organization-shift/organization-shift-mapping.controller");
const organization_shift_mapping_service_1 = require("./mapping/organization-shift/organization-shift-mapping.service");
const organization_policy_mapping_entity_1 = require("./mapping/organization-policy/entities/organization-policy-mapping.entity");
const organization_policy_mapping_controller_1 = require("./mapping/organization-policy/organization-policy-mapping.controller");
const organization_policy_mapping_service_1 = require("./mapping/organization-policy/organization-policy-mapping.service");
const organization_localization_mapping_entity_1 = require("./mapping/organization-localization/entities/organization-localization-mapping.entity");
const organization_localization_mapping_controller_1 = require("./mapping/organization-localization/organization-localization-mapping.controller");
const organization_localization_mapping_service_1 = require("./mapping/organization-localization/organization-localization-mapping.service");
const organization_leave_type_mapping_entity_1 = require("./mapping/organization-leave-type/entities/organization-leave-type-mapping-entity");
const organization_leave_type_mapping_service_1 = require("./mapping/organization-leave-type/organization-leave-type-mapping.service");
const organization_leave_type_mapping_controller_1 = require("./mapping/organization-leave-type/organization-leave-type-mapping-controller");
let ApexModule = class ApexModule {
};
exports.ApexModule = ApexModule;
exports.ApexModule = ApexModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                department_entity_1.Department,
                designation_entity_1.Designation,
                holiday_entity_1.Holiday,
                location_entity_1.Location,
                shift_entity_1.Shift,
                user_entity_1.User,
                role_entity_1.Role,
                calendar_entity_1.Calendar,
                audit_log_entity_1.AuditLog,
                organization_entity_1.Organization,
                organization_settings_entity_1.OrganizationSettings,
                policy_entity_1.Policy,
                employee_entity_1.Employee,
                job_type_entity_1.JobType,
                localization_entity_1.Localization,
                category_entity_1.Category,
                organization_department_mapping_entity_1.OrganizationDepartmentMapping,
                organization_designation_mapping_entity_1.OrganizationDesignationMapping,
                organization_holiday_mapping_entity_1.OrganizationHolidayMapping,
                organization_job_type_mapping_entity_1.OrganizationJobTypeMapping,
                organization_shift_mapping_entity_1.OrganizationShiftMapping,
                organization_policy_mapping_entity_1.OrganizationPolicyMapping,
                organization_localization_mapping_entity_1.OrganizationLocalizationMapping,
                organization_leave_type_mapping_entity_1.OrganizationLeaveTypeMapping
            ]),
        ],
        controllers: [
            department_controller_1.DepartmentController,
            audit_log_controller_1.AuditLogController,
            calendar_controller_1.CalendarController,
            designation_controller_1.DesignationController,
            holiday_controller_1.HolidayController,
            shift_controller_1.ShiftController,
            user_controller_1.UserController,
            role_controller_1.RoleController,
            location_controller_1.LocationController,
            organization_controller_1.OrganizationController,
            organization_settings_controller_1.OrganizationSettingsController,
            policy_controller_1.PolicyController,
            job_type_controller_1.JobTypeController,
            localization_controller_1.LocalizationController,
            category_controller_1.categoryController,
            organization_department_mapping_controller_1.OrganizationDepartmentMappingController,
            organization_designation_mapping_controller_1.OrganizationDesignationMappingController,
            organization_holiday_mapping_controller_1.OrganizationHolidayMappingController,
            organization_job_type_mapping_controller_1.OrganizationJobTypeMappingController,
            organization_shift_mapping_controller_1.OrganizationShiftMappingController,
            organization_policy_mapping_controller_1.OrganizationPolicyMappingController,
            organization_localization_mapping_controller_1.OrganizationLocalizationMappingController,
            organization_leave_type_mapping_controller_1.OrganizationLeaveTypeMappingController
        ],
        providers: [
            department_service_1.DepartmentService,
            audit_log_service_1.AuditLogService,
            calendar_service_1.CalendarService,
            designation_service_1.DesignationService,
            holiday_service_1.HolidayService,
            shift_service_1.ShiftService,
            user_service_1.UserService,
            role_service_1.RoleService,
            location_service_1.LocationService,
            organization_service_1.OrganizationService,
            organization_settings_service_1.OrganizationSettingsService,
            policy_service_1.PolicyService,
            job_type_service_1.JobTypeService,
            localization_service_1.LocalizationService,
            category_service_1.categoryService,
            organization_department_mapping_service_1.OrganizationDepartmentMappingService,
            organization_designation_mapping_service_1.OrganizationDesignationMappingService,
            organization_holiday_mapping_service_1.OrganizationHolidayMappingService,
            organization_job_type_mapping_service_1.OrganizationJobTypeMappingService,
            organization_shift_mapping_service_1.OrganizationShiftMappingService,
            organization_policy_mapping_service_1.OrganizationPolicyMappingService,
            organization_localization_mapping_service_1.OrganizationLocalizationMappingService,
            organization_leave_type_mapping_service_1.OrganizationLeaveTypeMappingService,
            roles_guard_1.RolesGuard,
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], ApexModule);
//# sourceMappingURL=apex.module.js.map