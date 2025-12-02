"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const employee_entity_1 = require("./employee/entities/employee.entity");
const employee_service_1 = require("./employee/employee.service");
const employee_controller_1 = require("./employee/employee.controller");
const employee_address_entity_1 = require("./employee-address/entities/employee-address.entity");
const employee_bank_account_entity_1 = require("./employee-bank-account/entities/employee-bank-account.entity");
const employee_document_entity_1 = require("./employee-document/entities/employee-document.entity");
const employee_statutory_id_entity_1 = require("./employee-statutory-id/entities/employee-statutory-id.entity");
const employee_address_controller_1 = require("./employee-address/employee-address.controller");
const employee_document_controller_1 = require("./employee-document/employee-document.controller");
const employee_bank_account_controller_1 = require("./employee-bank-account/employee-bank-account.controller");
const employee_statutory_id_controller_1 = require("./employee-statutory-id/employee-statutory-id.controller");
const employee_address_service_1 = require("./employee-address/employee-address.service");
const employee_document_service_1 = require("./employee-document/employee-document.service");
const employee_bank_account_service_1 = require("./employee-bank-account/employee-bank-account.service");
const employee_statutory_id_service_1 = require("./employee-statutory-id/employee-statutory-id.service");
const employee_personal_details_entity_1 = require("./employee-personal-details/entities/employee-personal-details.entity");
const employee_personal_details_controller_1 = require("./employee-personal-details/employee-personal-details.controller");
const employee_personal_details_service_1 = require("./employee-personal-details/employee-personal-details.service");
const employee_job_details_entity_1 = require("./employee-job-details/entities/employee-job-details.entity");
const employee_job_details_controller_1 = require("./employee-job-details/employee-job-details.controller");
const employee_job_details_service_1 = require("./employee-job-details/employee-job-details.service");
const employee_salary_details_entity_1 = require("./employee-salary-details/entities/employee-salary-details.entity");
const employee_salary_details_controller_1 = require("./employee-salary-details/employee-salary-details.controller");
const employee_salary_details_service_1 = require("./employee-salary-details/employee-salary-details.service");
const user_service_1 = require("../apex/user/user.service");
const email_service_1 = require("../../common/services/email.service");
const apex_module_1 = require("../apex/apex.module");
const document_entity_1 = require("../documents/entities/document.entity");
const leave_request_entity_1 = require("../leave/leave-request/entities/leave-request.entity");
const event_emitter_1 = require("@nestjs/event-emitter");
const employee_events_service_1 = require("./employee-events/employee-events.service");
const employee_events_controller_1 = require("./employee-events/employee-events.controller");
let EmployeeModule = class EmployeeModule {
};
exports.EmployeeModule = EmployeeModule;
exports.EmployeeModule = EmployeeModule = __decorate([
    (0, common_1.Module)({
        imports: [
            event_emitter_1.EventEmitterModule,
            typeorm_1.TypeOrmModule.forFeature([
                employee_entity_1.Employee,
                employee_address_entity_1.EmployeeAddress,
                employee_bank_account_entity_1.EmployeeBankAccount,
                employee_document_entity_1.EmployeeDocument,
                employee_statutory_id_entity_1.EmployeeStatutoryId,
                employee_personal_details_entity_1.EmployeePersonalDetails,
                employee_job_details_entity_1.EmployeeJobDetails,
                employee_salary_details_entity_1.EmployeeSalaryDetails,
                document_entity_1.Document,
                leave_request_entity_1.LeaveRequest,
            ]),
            apex_module_1.ApexModule
        ],
        controllers: [
            employee_controller_1.EmployeeController,
            employee_address_controller_1.EmployeeAddressController,
            employee_document_controller_1.EmployeeDocumentController,
            employee_bank_account_controller_1.EmployeeBankAccountController,
            employee_statutory_id_controller_1.EmployeeStatutoryIdController,
            employee_personal_details_controller_1.EmployeePersonalDetailsController,
            employee_job_details_controller_1.EmployeeJobDetailsController,
            employee_salary_details_controller_1.EmployeeSalaryDetailsController,
            employee_events_controller_1.EmployeeEventsController
        ],
        providers: [
            employee_service_1.EmployeeService,
            employee_address_service_1.EmployeeAddressService,
            employee_document_service_1.EmployeeDocumentService,
            employee_bank_account_service_1.EmployeeBankAccountService,
            employee_statutory_id_service_1.EmployeeStatutoryIdService,
            employee_personal_details_service_1.EmployeePersonalDetailsService,
            employee_job_details_service_1.EmployeeJobDetailsService,
            employee_salary_details_service_1.EmployeeSalaryDetailsService,
            user_service_1.UserService,
            email_service_1.EmailService,
            employee_events_service_1.EmployeeEventsService
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], EmployeeModule);
//# sourceMappingURL=employee.module.js.map