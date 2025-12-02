"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Localization = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let Localization = class Localization {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    country;
    currency;
    dateFormat;
    shiftTemplate;
    timezone;
    createdAt;
    updatedAt;
    companies;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, country: { required: true, type: () => String }, currency: { required: true, type: () => String }, dateFormat: { required: true, type: () => String }, shiftTemplate: { required: true, type: () => String }, timezone: { required: true, type: () => String }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, companies: { required: false, type: () => [Object] } };
    }
};
exports.Localization = Localization;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Localization.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Localization.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ length: 120, unique: true }),
    __metadata("design:type", String)
], Localization.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 160 }),
    __metadata("design:type", String)
], Localization.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 32, name: 'date_format' }),
    __metadata("design:type", String)
], Localization.prototype, "dateFormat", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 160, name: 'shift_template' }),
    __metadata("design:type", String)
], Localization.prototype, "shiftTemplate", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 64 }),
    __metadata("design:type", String)
], Localization.prototype, "timezone", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Localization.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Localization.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Localization.prototype, "companies", void 0);
exports.Localization = Localization = __decorate([
    (0, typeorm_1.Entity)('localizations')
], Localization);
//# sourceMappingURL=localization.entity.js.map