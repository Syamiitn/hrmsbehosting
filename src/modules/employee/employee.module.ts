import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employee } from './employee/entities/employee.entity';
import { EmployeeService } from './employee/employee.service';
import { EmployeeController } from './employee/employee.controller';
import { EmployeeAddress } from './employee-address/entities/employee-address.entity';
import { EmployeeBankAccount } from './employee-bank-account/entities/employee-bank-account.entity';
import { EmployeeDocument } from './employee-document/entities/employee-document.entity';
import { EmployeeStatutoryId } from './employee-statutory-id/entities/employee-statutory-id.entity';
import { EmployeeAddressController } from './employee-address/employee-address.controller';
import { EmployeeDocumentController } from './employee-document/employee-document.controller';
import { EmployeeBankAccountController } from './employee-bank-account/employee-bank-account.controller';
import { EmployeeStatutoryIdController } from './employee-statutory-id/employee-statutory-id.controller';
import { EmployeeAddressService } from './employee-address/employee-address.service';
import { EmployeeDocumentService } from './employee-document/employee-document.service';
import { EmployeeBankAccountService } from './employee-bank-account/employee-bank-account.service';
import { EmployeeStatutoryIdService } from './employee-statutory-id/employee-statutory-id.service';
import { EmployeePersonalDetails } from './employee-personal-details/entities/employee-personal-details.entity';
import { EmployeePersonalDetailsController } from './employee-personal-details/employee-personal-details.controller';
import { EmployeePersonalDetailsService } from './employee-personal-details/employee-personal-details.service';
import { EmployeeJobDetails } from './employee-job-details/entities/employee-job-details.entity';
import { EmployeeJobDetailsController } from './employee-job-details/employee-job-details.controller';
import { EmployeeJobDetailsService } from './employee-job-details/employee-job-details.service';
import { EmployeeSalaryDetails } from './employee-salary-details/entities/employee-salary-details.entity';
import { EmployeeSalaryDetailsController } from './employee-salary-details/employee-salary-details.controller';
import { EmployeeSalaryDetailsService } from './employee-salary-details/employee-salary-details.service';
import { UserService } from '../apex/user/user.service';
import { EmailService } from 'src/common/services/email.service';
import { ApexModule } from '../apex/apex.module';
import { Document } from '../documents/entities/document.entity';
import { LeaveRequest } from '../leave/leave-request/entities/leave-request.entity';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { EmployeeEventsService } from './employee-events/employee-events.service';
import { EmployeeEventsController } from './employee-events/employee-events.controller';

@Module({
  imports: [
    EventEmitterModule,
    TypeOrmModule.forFeature([
      Employee,
      EmployeeAddress,
      EmployeeBankAccount,
      EmployeeDocument,
      EmployeeStatutoryId,
      EmployeePersonalDetails,
      EmployeeJobDetails,
      EmployeeSalaryDetails,
      Document,
      LeaveRequest,
    ]),
    ApexModule
  ],
  controllers: [
    EmployeeController,
    EmployeeAddressController,
    EmployeeDocumentController,
    EmployeeBankAccountController,
    EmployeeStatutoryIdController,
    EmployeePersonalDetailsController,
    EmployeeJobDetailsController,
    EmployeeSalaryDetailsController,
    EmployeeEventsController
  ],
  providers: [
    EmployeeService,
    EmployeeAddressService,
    EmployeeDocumentService,
    EmployeeBankAccountService,
    EmployeeStatutoryIdService,
    EmployeePersonalDetailsService,
    EmployeeJobDetailsService,
    EmployeeSalaryDetailsService,
    UserService,
    EmailService,
    EmployeeEventsService
  ],
  exports: [TypeOrmModule],
})
export class EmployeeModule {}
