"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requirePersonalDetails = requirePersonalDetails;
exports.buildEmployeeData = buildEmployeeData;
exports.buildPersonalDetailsData = buildPersonalDetailsData;
exports.applyEmployeeUpdates = applyEmployeeUpdates;
const common_1 = require("@nestjs/common");
const employee_entity_1 = require("../entities/employee.entity");
function requirePersonalDetails(details) {
    if (!details || Object.keys(details).length === 0) {
        throw new common_1.BadRequestException('Personal details are required to create an employee');
    }
    if (!details.firstName || typeof details.firstName !== 'string') {
        throw new common_1.BadRequestException('personalDetails.firstName is required');
    }
}
function buildEmployeeData(dto) {
    return {
        employeeCode: dto.employeeCode.trim(),
        sequenceNumber: dto.sequenceNumber,
        employmentType: dto.employmentType ?? employee_entity_1.EmploymentType.FULL_TIME,
        status: dto.status ?? employee_entity_1.EmployeeStatus.ACTIVE,
        hireDate: dto.hireDate,
        exitDate: dto.exitDate ?? null,
        isCustom: dto.isCustom ?? false,
        isActive: dto.isActive ?? true,
        onboardingStatus: dto.onboardingStatus ?? employee_entity_1.OnboardingStatus.PENDING,
        legalEntityId: dto.legalEntityId ?? null,
        bussinessUnitId: dto.bussinessUnitId ?? null,
    };
}
function buildPersonalDetailsData(employeeId, personalDetails) {
    return {
        employeeId,
        firstName: personalDetails.firstName ?? null,
        lastName: personalDetails.lastName ?? null,
        middleName: personalDetails.middleName ?? null,
        displayName: personalDetails.displayName ?? null,
        phoneNumber: personalDetails.phoneNumber ?? null,
        dateOfBirth: personalDetails.dateOfBirth ?? null,
        gender: personalDetails.gender ?? null,
        personalEmail: personalDetails.personalEmail ?? null,
        alternativePhone: personalDetails.alternativePhone ?? null,
        maritalStatus: personalDetails.maritalStatus ?? undefined,
        spouseName: personalDetails.spouseName ?? null,
        fatherName: personalDetails.fatherName ?? null,
        motherName: personalDetails.motherName ?? null,
        bloodGroup: personalDetails.bloodGroup ?? null,
        nationality: personalDetails.nationality ?? null,
        religion: personalDetails.religion ?? null,
        languagesKnown: personalDetails.languagesKnown ?? null,
        hobbies: personalDetails.hobbies ?? null,
        currentAddress: personalDetails.currentAddress ?? null,
        permanentAddress: personalDetails.permanentAddress ?? null,
        emergencyContactName: personalDetails.emergencyContactName ?? null,
        emergencyContactNumber: personalDetails.emergencyContactNumber ?? null,
        disability: personalDetails.disability ?? false,
        disabilityDetails: personalDetails.disabilityDetails ?? null,
        additionalInfo: personalDetails.additionalInfo ?? null,
        isActive: personalDetails.isActive ?? true,
        employee: { id: employeeId }
    };
}
function applyEmployeeUpdates(employee, dto) {
    if (dto.employeeCode !== undefined) {
        employee.employeeCode = dto.employeeCode.trim();
    }
    if (dto.sequenceNumber !== undefined) {
        employee.sequenceNumber = dto.sequenceNumber;
    }
    if (dto.employmentType !== undefined) {
        employee.employmentType = dto.employmentType;
    }
    if (dto.status !== undefined) {
        employee.status = dto.status;
    }
    if (dto.hireDate !== undefined) {
        employee.hireDate = dto.hireDate;
    }
    if (dto.exitDate !== undefined) {
        employee.exitDate = dto.exitDate ?? null;
    }
    if (dto.isCustom !== undefined) {
        employee.isCustom = dto.isCustom;
    }
    if (dto.isActive !== undefined) {
        employee.isActive = dto.isActive;
    }
    if (dto.onboardingStatus !== undefined) {
        employee.onboardingStatus = dto.onboardingStatus;
    }
    if (dto.legalEntityId !== undefined) {
        employee.legalEntityId = dto.legalEntityId ?? null;
    }
    if (dto.bussinessUnitId !== undefined) {
        employee.bussinessUnitId = dto.bussinessUnitId ?? null;
    }
    return employee;
}
//# sourceMappingURL=employee.util.js.map