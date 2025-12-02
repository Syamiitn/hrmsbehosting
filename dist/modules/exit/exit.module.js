"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExitModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const exit_task_controller_1 = require("./exit-task/exit-task.controller");
const exit_task_service_1 = require("./exit-task/exit-task.service");
const exit_task_entity_1 = require("./exit-task/entities/exit-task.entity");
const exit_process_entity_1 = require("./exit-process/entities/exit-process.entity");
const exit_checklist_master_entity_1 = require("./exit-checklist-master/entities/exit-checklist-master.entity");
const final_settlement_entity_1 = require("./final-settlement/entities/final-settlement.entity");
const exit_checklist_master_controller_1 = require("./exit-checklist-master/exit-checklist-master.controller");
const exit_process_controller_1 = require("./exit-process/exit-process.controller");
const final_settlement_controller_1 = require("./final-settlement/final-settlement.controller");
const exit_process_service_1 = require("./exit-process/exit-process.service");
const exit_checklist_master_service_1 = require("./exit-checklist-master/exit-checklist-master.service");
const final_settlement_service_1 = require("./final-settlement/final-settlement.service");
let ExitModule = class ExitModule {
};
exports.ExitModule = ExitModule;
exports.ExitModule = ExitModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                exit_task_entity_1.ExitTask,
                exit_process_entity_1.ExitProcess,
                exit_checklist_master_entity_1.ExitChecklistMaster,
                final_settlement_entity_1.FinalSettlement,
            ]),
        ],
        controllers: [
            exit_task_controller_1.ExitTaskController,
            exit_process_controller_1.ExitProcessController,
            exit_checklist_master_controller_1.ExitChecklistMasterController,
            final_settlement_controller_1.FinalSettlementController,
        ],
        providers: [
            exit_task_service_1.ExitTaskService,
            exit_process_service_1.ExitProcessService,
            exit_checklist_master_service_1.ExitChecklistMasterService,
            final_settlement_service_1.FinalSettlementService,
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], ExitModule);
//# sourceMappingURL=exit.module.js.map