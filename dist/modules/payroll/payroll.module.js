"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PayrollModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const payroll_run_entity_1 = require("./payroll-run/entities/payroll-run.entity");
const payroll_run_controller_1 = require("./payroll-run/payroll-run.controller");
const payroll_run_service_1 = require("./payroll-run/payroll-run.service");
const payroll_run_item_entity_1 = require("./payroll-run-item/entities/payroll-run-item.entity");
const payroll_run_item_breakup_entity_1 = require("./payroll-run-item-breakup/entities/payroll-run-item-breakup.entity");
const salary_component_entity_1 = require("./salary-component/entities/salary-component.entity");
const payroll_run_item_controller_1 = require("./payroll-run-item/payroll-run-item.controller");
const payroll_run_item_breakup_controller_1 = require("./payroll-run-item-breakup/payroll-run-item-breakup.controller");
const salary_component_controller_1 = require("./salary-component/salary-component.controller");
const payroll_run_item_service_1 = require("./payroll-run-item/payroll-run-item.service");
const payroll_run_item_breakup_service_1 = require("./payroll-run-item-breakup/payroll-run-item-breakup.service");
const salary_component_service_1 = require("./salary-component/salary-component.service");
let PayrollModule = class PayrollModule {
};
exports.PayrollModule = PayrollModule;
exports.PayrollModule = PayrollModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                payroll_run_entity_1.PayrollRun,
                payroll_run_item_entity_1.PayrollRunItem,
                payroll_run_item_breakup_entity_1.PayrollRunItemBreakup,
                salary_component_entity_1.SalaryComponent,
            ]),
        ],
        controllers: [
            payroll_run_controller_1.PayrollRunController,
            payroll_run_item_controller_1.PayrollRunItemController,
            payroll_run_item_breakup_controller_1.PayrollRunItemBreakupController,
            salary_component_controller_1.SalaryComponentController,
        ],
        providers: [
            payroll_run_service_1.PayrollRunService,
            payroll_run_item_service_1.PayrollRunItemService,
            payroll_run_item_breakup_service_1.PayrollRunItemBreakupService,
            salary_component_service_1.SalaryComponentService,
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], PayrollModule);
//# sourceMappingURL=payroll.module.js.map