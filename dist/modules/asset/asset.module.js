"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const asset_entity_1 = require("./asset/entities/asset.entity");
const asset_service_1 = require("./asset/asset.service");
const asset_controller_1 = require("./asset/asset.controller");
const asset_assignment_entity_1 = require("./asset-assignment/entities/asset-assignment.entity");
const asset_assignment_controller_1 = require("./asset-assignment/asset-assignment.controller");
const asset_assignment_service_1 = require("./asset-assignment/asset-assignment.service");
let AssetModule = class AssetModule {
};
exports.AssetModule = AssetModule;
exports.AssetModule = AssetModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([asset_entity_1.Asset, asset_assignment_entity_1.AssetAssignment])],
        controllers: [asset_controller_1.AssetController, asset_assignment_controller_1.AssetAssignmentController],
        providers: [asset_service_1.AssetService, asset_assignment_service_1.AssetAssignmentService],
        exports: [typeorm_1.TypeOrmModule],
    })
], AssetModule);
//# sourceMappingURL=asset.module.js.map