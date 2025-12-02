import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaveTypeController } from './leave-type/leave-type.controller';
import { LeaveTypeService } from './leave-type/leave-type.service';
import { LeaveType } from './leave-type/entities/leave-type.entity';
import { LeaveRequest } from './leave-request/entities/leave-request.entity';
import { LeaveAllocation } from './leave-allocation/entities/leave-allocation.entity';
import { LeaveAssignment } from './leave-assignment/entities/leave-assignment.entity';
import { LeaveRequestController } from './leave-request/leave-request.controller';
import { LeaveAllocationController } from './leave-allocation/leave-allocation.controller';
import { LeaveAssignmentController } from './leave-assignment/leave-assignment.controller';
import { LeaveRequestService } from './leave-request/leave-request.service';
import { LeaveAllocationService } from './leave-allocation/leave-allocation.service';
import { LeaveAssignmentService } from './leave-assignment/leave-assignment.service';
import { Employee } from '../employee/employee/entities/employee.entity';
import { LeaveBalance } from './leave-balance/entities/leave-balance.entity';
import { LeaveBalanceService } from './leave-balance/leave-balance.service';
import { LeaveBalanceController } from './leave-balance/leave-balance.controller';
import { OverlapResolverService } from './leave-request/overlap/overlap-resolver.service';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LeaveBalanceListener } from './leave-balance/listeners/leave-balance.listener';
import { EmployeeJobDetails } from '../employee/employee-job-details/entities/employee-job-details.entity';
import { OrganizationLeaveTypeMappingService } from '../apex/mapping/organization-leave-type/organization-leave-type-mapping.service';
import { OrganizationLeaveTypeMapping } from '../apex/mapping/organization-leave-type/entities/organization-leave-type-mapping-entity';

@Module({
  imports: [
    EventEmitterModule,
    TypeOrmModule.forFeature([
      LeaveType,
      LeaveRequest,
      LeaveAllocation,
      LeaveAssignment,
      LeaveBalance,
      Employee,
      EmployeeJobDetails,
      OrganizationLeaveTypeMapping
    ]),
  ],
  controllers: [
    LeaveTypeController,
    LeaveRequestController,
    LeaveAllocationController,
    LeaveAssignmentController,
    LeaveBalanceController
  ],
  providers: [
    LeaveTypeService,
    LeaveRequestService,
    LeaveAllocationService,
    LeaveAssignmentService,
    LeaveBalanceService,
    LeaveBalanceListener,
    OrganizationLeaveTypeMappingService,
    OverlapResolverService
  ],
  exports: [TypeOrmModule,OrganizationLeaveTypeMappingService],
})
export class LeaveModule {}
