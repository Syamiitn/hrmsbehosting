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
exports.EmployeePersonalDetails = exports.BloodGroup = exports.MaritalStatus = exports.GenderPD = void 0;
const openapi = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
var GenderPD;
(function (GenderPD) {
    GenderPD["MALE"] = "male";
    GenderPD["FEMALE"] = "female";
    GenderPD["OTHER"] = "other";
    GenderPD["PREFER_NOT_TO_SAY"] = "prefer_not_to_say";
})(GenderPD || (exports.GenderPD = GenderPD = {}));
var MaritalStatus;
(function (MaritalStatus) {
    MaritalStatus["SINGLE"] = "single";
    MaritalStatus["MARRIED"] = "married";
    MaritalStatus["DIVORCED"] = "divorced";
    MaritalStatus["WIDOWED"] = "widowed";
    MaritalStatus["SEPARATED"] = "separated";
    MaritalStatus["OTHER"] = "other";
})(MaritalStatus || (exports.MaritalStatus = MaritalStatus = {}));
var BloodGroup;
(function (BloodGroup) {
    BloodGroup["A_POS"] = "A+";
    BloodGroup["A_NEG"] = "A-";
    BloodGroup["B_POS"] = "B+";
    BloodGroup["B_NEG"] = "B-";
    BloodGroup["O_POS"] = "O+";
    BloodGroup["O_NEG"] = "O-";
    BloodGroup["AB_POS"] = "AB+";
    BloodGroup["AB_NEG"] = "AB-";
})(BloodGroup || (exports.BloodGroup = BloodGroup = {}));
const employee_entity_1 = require("../../employee/entities/employee.entity");
const uuid_util_1 = require("../../../../common/utils/uuid.util");
let EmployeePersonalDetails = class EmployeePersonalDetails {
    id;
    assignUuid() {
        this.id = (0, uuid_util_1.generateUuidV7)();
    }
    profilePicUrl;
    firstName;
    lastName;
    middleName;
    displayName;
    phoneNumber;
    dateOfBirth;
    gender;
    personalEmail;
    alternativePhone;
    maritalStatus;
    spouseName;
    fatherName;
    motherName;
    bloodGroup;
    nationality;
    religion;
    languagesKnown;
    hobbies;
    currentAddress;
    permanentAddress;
    emergencyContactName;
    emergencyContactNumber;
    disability;
    disabilityDetails;
    additionalInfo;
    isActive;
    createdAt;
    updatedAt;
    employee;
    employeeId;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, profilePicUrl: { required: false, type: () => String, nullable: true }, firstName: { required: false, type: () => String, nullable: true }, lastName: { required: false, type: () => String, nullable: true }, middleName: { required: false, type: () => String, nullable: true }, displayName: { required: false, type: () => String, nullable: true }, phoneNumber: { required: false, type: () => String, nullable: true }, dateOfBirth: { required: false, type: () => String, nullable: true }, gender: { required: false, nullable: true, enum: require("./employee-personal-details.entity").GenderPD }, personalEmail: { required: false, type: () => String, nullable: true }, alternativePhone: { required: false, type: () => String, nullable: true }, maritalStatus: { required: true, enum: require("./employee-personal-details.entity").MaritalStatus }, spouseName: { required: false, type: () => String, nullable: true }, fatherName: { required: false, type: () => String, nullable: true }, motherName: { required: false, type: () => String, nullable: true }, bloodGroup: { required: false, nullable: true, enum: require("./employee-personal-details.entity").BloodGroup }, nationality: { required: false, type: () => String, nullable: true }, religion: { required: false, type: () => String, nullable: true }, languagesKnown: { required: false, type: () => [String], nullable: true }, hobbies: { required: false, type: () => String, nullable: true }, currentAddress: { required: false, type: () => Object, nullable: true }, permanentAddress: { required: false, type: () => Object, nullable: true }, emergencyContactName: { required: false, type: () => String, nullable: true }, emergencyContactNumber: { required: false, type: () => String, nullable: true }, disability: { required: true, type: () => Boolean }, disabilityDetails: { required: false, type: () => String, nullable: true }, additionalInfo: { required: false, type: () => Object, nullable: true }, isActive: { required: true, type: () => Boolean }, createdAt: { required: true, type: () => Date }, updatedAt: { required: true, type: () => Date }, employee: { required: true, type: () => require("../../employee/entities/employee.entity").Employee }, employeeId: { required: true, type: () => String } };
    }
};
exports.EmployeePersonalDetails = EmployeePersonalDetails;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], EmployeePersonalDetails.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EmployeePersonalDetails.prototype, "assignUuid", null);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 750, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "profilePicUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 120, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "middleName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 240, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "displayName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true, unique: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "dateOfBirth", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: GenderPD, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "gender", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true, unique: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "personalEmail", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "alternativePhone", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: MaritalStatus, default: MaritalStatus.SINGLE }),
    __metadata("design:type", String)
], EmployeePersonalDetails.prototype, "maritalStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "spouseName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "fatherName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "motherName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: BloodGroup, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "bloodGroup", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "nationality", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 80, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "religion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "languagesKnown", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "hobbies", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "currentAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "permanentAddress", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 160, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "emergencyContactName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "emergencyContactNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], EmployeePersonalDetails.prototype, "disability", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "disabilityDetails", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'json', nullable: true }),
    __metadata("design:type", Object)
], EmployeePersonalDetails.prototype, "additionalInfo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], EmployeePersonalDetails.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeePersonalDetails.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], EmployeePersonalDetails.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => employee_entity_1.Employee, employee => employee.personalDetails),
    (0, typeorm_1.JoinColumn)({ name: 'employeeId' }),
    __metadata("design:type", employee_entity_1.Employee)
], EmployeePersonalDetails.prototype, "employee", void 0);
__decorate([
    (0, typeorm_1.RelationId)((pd) => pd.employee),
    __metadata("design:type", String)
], EmployeePersonalDetails.prototype, "employeeId", void 0);
exports.EmployeePersonalDetails = EmployeePersonalDetails = __decorate([
    (0, typeorm_1.Entity)({ name: 'employee_personal_details' })
], EmployeePersonalDetails);
//# sourceMappingURL=employee-personal-details.entity.js.map