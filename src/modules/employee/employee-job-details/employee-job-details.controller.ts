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

import { EmployeeJobDetailsService } from './employee-job-details.service';
import { CreateEmployeeJobDetailsDto } from './dto/create-employee-job-details.dto';
import { UpdateEmployeeJobDetailsDto } from './dto/update-employee-job-details.dto';
import { QueryEmployeeJobDetailsDto } from './dto/query-employee-job-details.dto';


@Controller('employee-job-details')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class EmployeeJobDetailsController {
  constructor(private readonly service: EmployeeJobDetailsService) {}

  @Post()
  async create(@Body() dto: CreateEmployeeJobDetailsDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryEmployeeJobDetailsDto) {
    try {
      return await this.service.findAll(query);
    } catch (err) {
      throw err;
    }
  }

  @Get(':departmentId/managers')
  async findManagersByDepartment(
    @Param('departmentId') departmentId: string,
  ) {
    try {
      return await this.service.findManagersByDepartmentId(departmentId);
    } catch (err) {
      throw err;
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.service.findOne(id);
    } catch (err) {
      throw err;
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateEmployeeJobDetailsDto,
  ) {
    try {
      return await this.service.update(id, dto);
    } catch (err) {
      throw err;
    }
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id') id: string) {
    try {
      await this.service.remove(id);
    } catch (err) {
      throw err;
    }
  }
}
