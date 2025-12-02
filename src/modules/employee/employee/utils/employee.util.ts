import { BadRequestException } from '@nestjs/common';
import { Employee, EmployeeStatus, EmploymentType, OnboardingStatus } from '../entities/employee.entity';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { UpdateEmployeeDto } from '../dto/update-employee.dto';

export function requirePersonalDetails(details?: Record<string, any> | null): void {
  if (!details || Object.keys(details).length === 0) {
    throw new BadRequestException('Personal details are required to create an employee');
  }

  if (!details.firstName || typeof details.firstName !== 'string') {
    throw new BadRequestException('personalDetails.firstName is required');
  }
}

export function buildEmployeeData(dto: CreateEmployeeDto): Partial<Employee> {
  return {
    employeeCode: dto.employeeCode.trim(),
    sequenceNumber: dto.sequenceNumber,
    employmentType: dto.employmentType ?? EmploymentType.FULL_TIME,
    status: dto.status ?? EmployeeStatus.ACTIVE,
    hireDate: dto.hireDate,
    exitDate: dto.exitDate ?? null,
    isCustom: dto.isCustom ?? false,
    isActive: dto.isActive ?? true,
    onboardingStatus: dto.onboardingStatus ?? OnboardingStatus.PENDING,
    legalEntityId: dto.legalEntityId ?? null,
    bussinessUnitId: dto.bussinessUnitId ?? null,
  };
}

export function buildPersonalDetailsData(
  employeeId: string,
  personalDetails: Record<string, any>,
): Record<string, any> {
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
    employee:{id:employeeId}
  };
}

export function applyEmployeeUpdates(employee: Employee, dto: UpdateEmployeeDto): Employee {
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
