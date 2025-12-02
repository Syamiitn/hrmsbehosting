import { Module } from '@nestjs/common';
import { RolesGuard } from '../../common/guards/roles.guard';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartmentController } from './department/department.controller';
import { DepartmentService } from './department/department.service';
import { Department } from './department/entities/department.entity';
import { Designation } from './designation/entities/designation.entity';
import { Holiday } from './holiday/entities/holiday.entity';
import { Shift } from './shift/entities/shift.entity';
import { User } from './user/entities/user.entity';
import { Role } from './role/entities/role.entity';
import { Calendar } from './calendar/entities/calendar.entity';
import { AuditLog } from './audit-log/entities/audit-log.entity';
import { AuditLogController } from './audit-log/audit-log.controller';
import { CalendarController } from './calendar/calendar.controller';
import { DesignationController } from './designation/designation.controller';
import { HolidayController } from './holiday/holiday.controller';
import { ShiftController } from './shift/shift.controller';
import { UserController } from './user/user.controller';
import { RoleController } from './role/role.controller';
import { RoleService } from './role/role.service';
import { UserService } from './user/user.service';
import { ShiftService } from './shift/shift.service';
import { HolidayService } from './holiday/holiday.service';
import { DesignationService } from './designation/designation.service';
import { CalendarService } from './calendar/calendar.service';
import { AuditLogService } from './audit-log/audit-log.service';
import { Location } from './location/entities/location.entity';
import { LocationController } from './location/location.controller';
import { LocationService } from './location/location.service';
import { Organization } from './organization/entities/organization.entity';
import { OrganizationController } from './organization/organization.controller';
import { OrganizationService } from './organization/organization.service';
import { OrganizationSettings } from './organization-settings/entities/organization-settings.entity';
import { OrganizationSettingsController } from './organization-settings/organization-settings.controller';
import { OrganizationSettingsService } from './organization-settings/organization-settings.service';
import { Policy } from './policy/entities/policy.entity';
import { PolicyController } from './policy/policy.controller';
import { PolicyService } from './policy/policy.service';
import { Employee } from '../employee/employee/entities/employee.entity';
import { JobType } from './job-type/entities/job-type.entity';
import { JobTypeController } from './job-type/job-type.controller';
import { JobTypeService } from './job-type/job-type.service';
import { Localization } from './localization/entities/localization.entity';
import { LocalizationController } from './localization/localization.controller';
import { LocalizationService } from './localization/localization.service';
import { Category } from './categories/entities/category.entity';
import { categoryController } from './categories/category.controller';
import { categoryService } from './categories/category.service';
import { OrganizationDepartmentMapping } from './mapping/organization-department/entities/organization-department-mapping.entity';
import { OrganizationDepartmentMappingController } from './mapping/organization-department/organization-department-mapping.controller';
import { OrganizationDepartmentMappingService } from './mapping/organization-department/organization-department-mapping.service';
import { OrganizationDesignationMapping } from './mapping/organization-designation/entities/organization-designation-mapping.entity';
import { OrganizationDesignationMappingController } from './mapping/organization-designation/organization-designation-mapping.controller';
import { OrganizationDesignationMappingService } from './mapping/organization-designation/organization-designation-mapping.service';
import { OrganizationHolidayMapping } from './mapping/organization-holiday/entities/organization-holiday-mapping.entity';
import { OrganizationHolidayMappingController } from './mapping/organization-holiday/organization-holiday-mapping.controller';
import { OrganizationHolidayMappingService } from './mapping/organization-holiday/organization-holiday-mapping.service';
import { OrganizationJobTypeMapping } from './mapping/organization-job-type/entities/organization-job-type-mapping.entity';
import { OrganizationJobTypeMappingController } from './mapping/organization-job-type/organization-job-type-mapping.controller';
import { OrganizationJobTypeMappingService } from './mapping/organization-job-type/organization-job-type-mapping.service';
import { OrganizationShiftMapping } from './mapping/organization-shift/entities/organization-shift-mapping.entity';
import { OrganizationShiftMappingController } from './mapping/organization-shift/organization-shift-mapping.controller';
import { OrganizationShiftMappingService } from './mapping/organization-shift/organization-shift-mapping.service';
import { OrganizationPolicyMapping } from './mapping/organization-policy/entities/organization-policy-mapping.entity';
import { OrganizationPolicyMappingController } from './mapping/organization-policy/organization-policy-mapping.controller';
import { OrganizationPolicyMappingService } from './mapping/organization-policy/organization-policy-mapping.service';
import { OrganizationLocalizationMapping } from './mapping/organization-localization/entities/organization-localization-mapping.entity';
import { OrganizationLocalizationMappingController } from './mapping/organization-localization/organization-localization-mapping.controller';
import { OrganizationLocalizationMappingService } from './mapping/organization-localization/organization-localization-mapping.service';
import { OrganizationLeaveTypeMapping } from './mapping/organization-leave-type/entities/organization-leave-type-mapping-entity';
import { OrganizationLeaveTypeMappingService } from './mapping/organization-leave-type/organization-leave-type-mapping.service';
import { OrganizationLeaveTypeMappingController } from './mapping/organization-leave-type/organization-leave-type-mapping-controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Department,
      Designation,
      Holiday,
      Location,
      Shift,
      User,
      Role,
      Calendar,
      AuditLog,
      Organization,
      OrganizationSettings,
      Policy,
      Employee,
      JobType,
      Localization,
      Category,
      OrganizationDepartmentMapping,
      OrganizationDesignationMapping,
      OrganizationHolidayMapping,
      OrganizationJobTypeMapping,
      OrganizationShiftMapping,
      OrganizationPolicyMapping,
      OrganizationLocalizationMapping,
      OrganizationLeaveTypeMapping
    ]),
  ],
  controllers: [
    DepartmentController,
    AuditLogController,
    CalendarController,
    DesignationController,
    HolidayController,
    ShiftController,
    UserController,
    RoleController,
    LocationController,
    OrganizationController,
    OrganizationSettingsController,
    PolicyController,
    JobTypeController,
    LocalizationController,
    categoryController,
    OrganizationDepartmentMappingController,
    OrganizationDesignationMappingController,
    OrganizationHolidayMappingController,
    OrganizationJobTypeMappingController,
    OrganizationShiftMappingController,
    OrganizationPolicyMappingController,
    OrganizationLocalizationMappingController,
    OrganizationLeaveTypeMappingController
  ],
  providers: [
    DepartmentService,
    AuditLogService,
    CalendarService,
    DesignationService,
    HolidayService,
    ShiftService,
    UserService,
    RoleService,
    LocationService,
    OrganizationService,
    OrganizationSettingsService,
    PolicyService,
    JobTypeService,
    LocalizationService,
    categoryService,
     OrganizationDepartmentMappingService,
    OrganizationDesignationMappingService,
    OrganizationHolidayMappingService,
    OrganizationJobTypeMappingService,
    OrganizationShiftMappingService,
    OrganizationPolicyMappingService,
    OrganizationLocalizationMappingService,
    OrganizationLeaveTypeMappingService,
    RolesGuard,
  ],
  exports: [TypeOrmModule],
})
export class ApexModule {}
