"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeparationModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const separation_entity_1 = require("./separation/entities/separation.entity");
const separation_task_entity_1 = require("./separation-task/entities/separation-task.entity");
const separation_task_controller_1 = require("./separation-task/separation-task.controller");
const separation_task_service_1 = require("./separation-task/separation-task.service");
const separation_reason_entity_1 = require("./separation-reason/entities/separation-reason.entity");
const separation_reason_controller_1 = require("./separation-reason/separation-reason.controller");
const separation_reason_service_1 = require("./separation-reason/separation-reason.service");
const separation_category_entity_1 = require("./separation-category/entities/separation-category.entity");
const separation_category_controller_1 = require("./separation-category/separation-category.controller");
const separation_category_service_1 = require("./separation-category/separation-category.service");
const separation_controller_1 = require("./separation/separation.controller");
const separation_service_1 = require("./separation/separation.service");
let SeparationModule = class SeparationModule {
};
exports.SeparationModule = SeparationModule;
exports.SeparationModule = SeparationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                separation_entity_1.Separation,
                separation_task_entity_1.SeparationTask,
                separation_reason_entity_1.SeparationReason,
                separation_category_entity_1.SeparationCategory,
            ]),
        ],
        controllers: [
            separation_controller_1.SeparationController,
            separation_task_controller_1.SeparationTaskController,
            separation_reason_controller_1.SeparationReasonController,
            separation_category_controller_1.SeparationCategoryController,
        ],
        providers: [
            separation_service_1.SeparationService,
            separation_task_service_1.SeparationTaskService,
            separation_reason_service_1.SeparationReasonService,
            separation_category_service_1.SeparationCategoryService,
        ],
        exports: [typeorm_1.TypeOrmModule],
    })
], SeparationModule);
//# sourceMappingURL=separation.module.js.map