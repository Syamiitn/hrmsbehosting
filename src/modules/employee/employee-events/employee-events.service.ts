import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Employee } from "../employee/entities/employee.entity";
import { EmployeeJobDetails } from "../employee-job-details/entities/employee-job-details.entity";
import { EmployeePersonalDetails } from "../employee-personal-details/entities/employee-personal-details.entity";

@Injectable()
export class EmployeeEventsService {
  private readonly DEFAULT_RANGE_DAYS = 15;

  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,

    @InjectRepository(EmployeeJobDetails)
    private readonly jobDetailsRepo: Repository<EmployeeJobDetails>,

    @InjectRepository(EmployeePersonalDetails)
    private readonly personalDetailsRepo: Repository<EmployeePersonalDetails>,
  ) {}

  // -----------------------------------------------------
  // Date Helpers
  // -----------------------------------------------------

  private startOfDay(d: Date): Date {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  private addDays(d: Date, days: number): Date {
    const x = new Date(d);
    x.setDate(x.getDate() + days);
    return x;
  }

  private getNextOccurrence(base: Date, month: number, day: number): Date {
    const year = base.getFullYear();
    let next = new Date(year, month, day);

    if (next < base) {
      next = new Date(year + 1, month, day);
    }

    return next;
  }

  private getNextBirthday(dob: Date, today: Date) {
    return this.getNextOccurrence(today, dob.getMonth(), dob.getDate());
  }

  private getNextAnniversary(hireDate: Date, today: Date) {
    const next = this.getNextOccurrence(today, hireDate.getMonth(), hireDate.getDate());
    const yearsCompleted = next.getFullYear() - hireDate.getFullYear();
    return { next, yearsCompleted };
  }

  // -----------------------------------------------------
  // MAIN FUNCTION
  // -----------------------------------------------------

  async getUpcomingEvents(days?: number) {
    const rangeDays = days ?? this.DEFAULT_RANGE_DAYS;

    const today = this.startOfDay(new Date());
    const end = this.startOfDay(this.addDays(today, rangeDays));

    // -------------------------------------------------------------------
    // QUERY: Join Employee + JobDetails + PersonalDetails
    // -------------------------------------------------------------------
    const rows = await this.employeeRepo
      .createQueryBuilder("e")
      .leftJoin(
        EmployeeJobDetails,
        "jd",
        "jd.employeeId = e.id AND jd.isActive = 1",
      )
      .leftJoin(
        EmployeePersonalDetails,
        "pd",
        "pd.employeeId = e.id AND pd.isActive = 1",
      )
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
      .getRawMany<{
        employeeId: string;
        employeeCode: string;
        hireDate: string | null;
        employmentStatus: string;

        department: string | null;
        managerId: string | null;
        managerName: string | null;

        firstName: string | null;
        middleName: string | null;
        lastName: string | null;
        dateOfBirth: string | null;
      }>();

    const events: any[] = [];

    // -------------------------------------------------------------------
    // PROCESS EACH EMPLOYEE
    // -------------------------------------------------------------------
    for (const row of rows) {
      const fullName = [row.firstName, row.middleName, row.lastName]
        .filter(Boolean)
        .join(" ");

      // ---------------------------
      // BIRTHDAY EVENT
      // ---------------------------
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

      // ---------------------------
      // WORK ANNIVERSARY EVENT
      // ---------------------------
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

    // FINAL SORT BY DATE
    events.sort((a, b) => a.date.localeCompare(b.date));

    return { events };
  }
}
