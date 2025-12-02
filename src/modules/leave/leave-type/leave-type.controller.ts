import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  InternalServerErrorException,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { LeaveTypeService } from './leave-type.service';
import { CreateLeaveTypeDto } from './dto/create-leave-type.dto';
import { UpdateLeaveTypeDto } from './dto/update-leave-type.dto';
import { QueryLeaveTypeDto } from './dto/query-leave-type.dto';

@Controller('leave-types')
@UsePipes(
  new ValidationPipe({
    whitelist: true,             // Strip out fields not in DTO
    forbidNonWhitelisted: true,  // Throw error for unknown fields
    transform: true,             // Auto-transform query/body to DTO types
  }),
)
export class LeaveTypeController {
  constructor(private readonly service: LeaveTypeService) {}

  //  Create a new leave type
  @Post()
  async create(@Body() dto: CreateLeaveTypeDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Failed to create leave type');
    }
  }

  //  Get all leave types (supports filters, search, pagination)
  @Get()
  async findAll(@Query() query: QueryLeaveTypeDto) {
    try {
      return await this.service.findAll(query);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Failed to fetch leave types');
    }
  }

  //  Get single leave type by ID
  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.service.findOne(id);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Failed to fetch leave type');

    }
  }

  //  Update existing leave type
  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateLeaveTypeDto) {
    try {
      return await this.service.update(id, dto);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Failed to update leave type');

    }
  }

  //  Delete leave type by ID
  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    try {
      await this.service.remove(id);
    } catch (err) {
      if (err.getStatus) throw err;
      throw new InternalServerErrorException('Failed to delete leave type');

    }
  }
}
