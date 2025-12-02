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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeEventsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const employee_entity_1 = require("../employee/entities/employee.entity");
const employee_job_details_entity_1 = require("../employee-job-details/entities/employee-job-details.entity");
const employee_personal_details_entity_1 = require("../employee-personal-details/entities/employee-personal-details.entity");
let EmployeeEventsService = class EmployeeEventsService {
    employeeRepo;
    jobDetailsRepo;
    personalDetailsRepo;
    DEFAULT_RANGE_DAYS = 15;
    constructor(employeeRepo, jobDetailsRepo, personalDetailsRepo) {
        this.employeeRepo = employeeRepo;
        this.jobDetailsRepo = jobDetailsRepo;
        this.personalDetailsRepo = personalDetailsRepo;
    }
    startOfDay(d) {
        const x = new Date(d);
        x.setHours(0, 0, 0, 0);
        return x;
    }
    addDays(d, days) {
        const x = new Date(d);
        x.setDate(x.getDate() + days);
        return x;
    }
    getNextOccurrence(base, month, day) {
        const year = base.getFullYear();
        let next = new Date(year, month, day);
        if (next < base) {
            next = new Date(year + 1, month, day);
        }
        return next;
    }
    getNextBirthday(dob, today) {
        return this.getNextOccurrence(today, dob.getMonth(), dob.getDate());
    }
    getNextAnniversary(hireDate, today) {
        const next = this.getNextOccurrence(today, hireDate.getMonth(), hireDate.getDate());
        const yearsCompleted = next.getFullYear() - hireDate.getFullYear();
        return { next, yearsCompleted };
    }
    async getUpcomingEvents(days) {
        const rangeDays = days ?? this.DEFAULT_RANGE_DAYS;
        const today = this.startOfDay(new Date());
        const end = this.startOfDay(this.addDays(today, rangeDays));
        const rows = await this.employeeRepo
            .createQueryBuilder("e")
            .leftJoin(employee_job_details_entity_1.EmployeeJobDetails, "jd", "jd.employeeId = e.id AND jd.isActive = 1")
            .leftJoin(employee_personal_details_entity_1.EmployeePersonalDetails, "pd", "pd.employeeId = e.id AND pd.isActive = 1")
            .select([
            "e.id AS employeeId",
            "e.employeeCode AS employeeCode",
            "e.hireDate AS hireDate",
            "e.status AS employmentStatus",
            "jd.department AS department",
            "jd.managerId AS managerId",
            "jd.manager AS managerName",
            "pd.firstName AS firstName",
            "pd.middleName AS middleName",
            "pd.lastName AS lastName",
            "pd.dateOfBirth AS dateOfBirth",
        ])
            .where("e.status = :status", { status: "active" })
            .andWhere("e.isActive = :isActive", { isActive: 1 })
            .getRawMany();
        const events = [];
        for (const row of rows) {
            const fullName = [row.firstName, row.middleName, row.lastName]
                .filter(Boolean)
                .join(" ");
            if (row.dateOfBirth) {
                const dob = new Date(row.dateOfBirth);
                const nextBday = this.getNextBirthday(dob, today);
                if (nextBday >= today && nextBday <= end) {
                    events.push({
                        type: "birthday",
                        date: nextBday.toISOString().slice(0, 10),
                        employeeId: row.employeeId,
                        employeeCode: row.employeeCode,
                        name: fullName,
                        department: row.department,
                        managerId: row.managerId,
                        managerName: row.managerName,
                        meta: {},
                    });
                }
            }
            if (row.hireDate) {
                const hireDate = new Date(row.hireDate);
                const { next, yearsCompleted } = this.getNextAnniversary(hireDate, today);
                if (next >= today && next <= end && yearsCompleted >= 1) {
                    events.push({
                        type: "work_anniversary",
                        date: next.toISOString().slice(0, 10),
                        employeeId: row.employeeId,
                        employeeCode: row.employeeCode,
                        name: fullName,
                        department: row.department,
                        managerId: row.managerId,
                        managerName: row.managerName,
                        meta: { yearsCompleted },
                    });
                }
            }
        }
        events.sort((a, b) => a.date.localeCompare(b.date));
        return { events };
    }
};
exports.EmployeeEventsService = EmployeeEventsService;
exports.EmployeeEventsService = EmployeeEventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(employee_entity_1.Employee)),
    __param(1, (0, typeorm_1.InjectRepository)(employee_job_details_entity_1.EmployeeJobDetails)),
    __param(2, (0, typeorm_1.InjectRepository)(employee_personal_details_entity_1.EmployeePersonalDetails)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], EmployeeEventsService);
//# sourceMappingURL=employee-events.service.js.map