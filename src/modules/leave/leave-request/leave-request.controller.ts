import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  InternalServerErrorException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { LeaveRequestService } from './leave-request.service';
import { CreateLeaveRequestDto } from './dto/create-leave-request.dto';
import { UpdateLeaveRequestDto } from './dto/update-leave-request.dto';
import { QueryLeaveRequestDto } from './dto/query-leave-request.dto';
import { OverlapResolverService } from './overlap/overlap-resolver.service';
import { OverlapPreviewDto } from './overlap/dto/overlap-preview.dto';
import { OverlapApplyDto } from './overlap/dto/overlap-apply.dto';

@Controller('leave-requests')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class LeaveRequestController {
  constructor(
    private readonly service: LeaveRequestService,
    private readonly overlapResolver: OverlapResolverService,
  ) {}

  /** ✅ Create Leave Request */
  @Post()
  async create(@Body() dto: CreateLeaveRequestDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error creating leave request');
    }
  }

  //overlap
 @Get('overlaps')
  getOverlaps(@Query('hrId') hrId: string) {
    return this.overlapResolver.findOverlappingRequests(hrId);
  }


  /** ✅ Get All Leave Requests (supports filters) */
  @Get()
  async findAll(@Query() query: QueryLeaveRequestDto) {
    try {
      return await this.service.findAll(query);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error fetching leave requests');
    }
  }

  /** ✅ Get Single Leave Request by ID */
  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    try {
      return await this.service.findOne(id);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error fetching leave request');
    }
  }

  /** ✅ Update Leave Request */
  @Patch(':id')
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateLeaveRequestDto) {
    try {
      return await this.service.update(id, dto);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error updating leave request');
    }
  }

  /** ✅ Delete Leave Request */
  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    try {
      await this.service.remove(id);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error deleting leave request');
    }
  }

  /** ✅ Get Leave Requests by Employee ID */
  @Get('employee/:employeeId')
  async getByEmployee(@Param('employeeId', ParseUUIDPipe) employeeId: string) {
    try {
      return await this.service.findByEmployeeId(employeeId);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error fetching employee leave requests');
    }
  }

  /** Get Leave Requests under a Manager */
  @Get('manager/:managerId')
  async getByManager(@Param('managerId', ParseUUIDPipe) managerId: string, @Query('status') status?: string) {
    try {
      return await this.service.findByManagerId(managerId, status);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Unexpected error fetching manager leave requests');
    }
  }
  

@Post('overlap/preview/:id')
previewOverlap(
  @Param('id') id: string,
) {
  return this.overlapResolver.preview(id); // only 1 argument
}



  // inside leave-request.controller.ts

@Post(':id/resolve-overlap')
resolveOverlap(
  @Param('id') id: string,
  @Body() dto: OverlapApplyDto,
) {
  return this.overlapResolver.apply(id, dto);
}




}
