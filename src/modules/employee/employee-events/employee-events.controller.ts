import { Controller, Get, Query } from '@nestjs/common';
import { EmployeeEventsService } from './employee-events.service';

@Controller('employee-events')
export class EmployeeEventsController {
  constructor(private readonly eventsService: EmployeeEventsService) {}

  @Get('upcoming')
  async getUpcoming(@Query('days') days?: string) {
    const range = days ? Number(days) : undefined;
    return this.eventsService.getUpcomingEvents(range);
  }
}
