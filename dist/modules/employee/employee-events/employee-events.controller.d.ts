import { EmployeeEventsService } from './employee-events.service';
export declare class EmployeeEventsController {
    private readonly eventsService;
    constructor(eventsService: EmployeeEventsService);
    getUpcoming(days?: string): Promise<{
        events: any[];
    }>;
}
