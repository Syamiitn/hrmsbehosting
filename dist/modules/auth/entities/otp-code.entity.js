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
exports.OtpCode = exports.OtpPurpose = exports.OtpChannel = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../apex/user/entities/user.entity");
const uuid_util_1 = require("../../../common/utils/uuid.util");
var OtpChannel;
(function (OtpChannel) {
    OtpChannel["EMAIL"] = "email";
    OtpChannel["SMS"] = "sms";
    OtpChannel["ALL"] = "all";
})(OtpChannel || (exports.OtpChannel = OtpChannel = {}));
var OtpPurpose;
(function (OtpPurpose) {
    OtpPurpose["LOGIN"] = "login";
    OtpPurpose["ENABLE_2FA"] = "enable_2fa";
    OtpPurpose["RESET_PASSWORD"] = "reset_password";
})(OtpPurpose || (exports.OtpPurpose = OtpPurpose = {}));
let OtpCode = class OtpCode {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    userId;
    user;
    channel;
    destination;
    codeHash;
    purpose;
    expiresAt;
    consumedAt;
    attempts;
    createdAt;
    updatedAt;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, userId: { required: false, type: () => String, nullable: true }, user: { required: false, type: () => require("../../apex/user/entities/user.entity").User, nullable: true }, channel: { required: true, enum: require("./otp-code.entity").OtpChannel }, destination: { required: true, type: () => String }, codeHash: { required: true, type: () => String }, purpose: { required: true, enum: require("./otp-code.entity").OtpPurpose }, expiresAt: { required: true, type: () => Date }, consumedAt: { required: false, type: () => Date, nullable: true }, attempts: { required: true, type: () => Number }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date } };
    }
};
exports.OtpCode = OtpCode;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], OtpCode.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], OtpCode.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], OtpCode.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'CASCADE', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", Object)
], OtpCode.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: OtpChannel }),
    __metadata("design:type", String)
], OtpCode.prototype, "channel", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160 }),
    __metadata("design:type", String)
], OtpCode.prototype, "destination", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], OtpCode.prototype, "codeHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: OtpPurpose }),
    __metadata("design:type", String)
], OtpCode.prototype, "purpose", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OtpCode.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: true }),
    __metadata("design:type", Object)
], OtpCode.prototype, "consumedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 0 }),
    __metadata("design:type", Number)
], OtpCode.prototype, "attempts", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OtpCode.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], OtpCode.prototype, "updatedAt", void 0);
exports.OtpCode = OtpCode = __decorate([
    (0, typeorm_1.Entity)({ name: 'otp_codes' }),
    (0, typeorm_1.Index)('IDX_otp_userId', ['userId']),
    (0, typeorm_1.Index)('IDX_otp_purpose', ['purpose']),
    (0, typeorm_1.Index)('IDX_otp_expiresAt', ['expiresAt'])
], OtpCode);
//# sourceMappingURL=otp-code.entity.js.map