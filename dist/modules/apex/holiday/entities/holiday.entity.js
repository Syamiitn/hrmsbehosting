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
exports.Holiday = exports.HolidayType = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
var HolidayType;
(function (HolidayType) {
    HolidayType["PUBLIC"] = "public";
    HolidayType["COMPANY"] = "company";
    HolidayType["OPTIONAL"] = "optional";
    HolidayType["BANK"] = "bank";
    HolidayType["NATIONAL"] = "national";
    HolidayType["REGIONAL"] = "regional";
})(HolidayType || (exports.HolidayType = HolidayType = {}));
let Holiday = class Holiday {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    name;
    date;
    type;
    isRecurring;
    country;
    state;
    city;
    description;
    isActive;
    companies;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, name: { required: true, type: () => String }, date: { required: true, type: () => String }, type: { required: true, enum: require("./holiday.entity").HolidayType }, isRecurring: { required: true, type: () => Boolean }, country: { required: false, type: () => String, nullable: true }, state: { required: false, type: () => String, nullable: true }, city: { required: false, type: () => String, nullable: true }, description: { required: false, type: () => String, nullable: true }, isActive: { required: true, type: () => Boolean }, companies: { required: false, type: () => [Object] }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.Holiday = Holiday;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Holiday.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Holiday.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120 }),
    __metadata("design:type", String)
], Holiday.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], Holiday.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: HolidayType, default: HolidayType.PUBLIC }),
    __metadata("design:type", String)
], Holiday.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Holiday.prototype, "isRecurring", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], Holiday.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], Holiday.prototype, "state", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], Holiday.prototype, "city", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Holiday.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Holiday.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Array)
], Holiday.prototype, "companies", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Holiday.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Holiday.prototype, "updatedAt", void 0);
exports.Holiday = Holiday = __decorate([
    (0, typeorm_1.Entity)({ name: 'holidays' }),
    (0, typeorm_1.Unique)('UQ_holiday_date_name', ['date', 'name']),
    (0, typeorm_1.Index)('IDX_holiday_date', ['date']),
    (0, typeorm_1.Index)('IDX_holiday_type', ['type']),
    (0, typeorm_1.Index)('IDX_holiday_country', ['country'])
], Holiday);
//# sourceMappingURL=holiday.entity.js.map