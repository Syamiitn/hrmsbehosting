import { Repository } from "typeorm";
import { Employee } from "../employee/entities/employee.entity";
import { EmployeeJobDetails } from "../employee-job-details/entities/employee-job-details.entity";
import { EmployeePersonalDetails } from "../employee-personal-details/entities/employee-personal-details.entity";
export declare class EmployeeEventsService {
    private readonly employeeRepo;
    private readonly jobDetailsRepo;
    private readonly personalDetailsRepo;
    private readonly DEFAULT_RANGE_DAYS;
    constructor(employeeRepo: Repository<Employee>, jobDetailsRepo: Repository<EmployeeJobDetails>, personalDetailsRepo: Repository<EmployeePersonalDetails>);
    private startOfDay;
    private addDays;
    private getNextOccurrence;
    private getNextBirthday;
    private getNextAnniversary;
    getUpcomingEvents(days?: number): Promise<{
        events: any[];
    }>;
}
