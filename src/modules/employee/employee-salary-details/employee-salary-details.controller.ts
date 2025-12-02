import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  InternalServerErrorException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { EmployeeSalaryDetailsService } from './employee-salary-details.service';
import { CreateEmployeeSalaryDetailsDto } from './dto/create-employee-salary-details.dto';
import { UpdateEmployeeSalaryDetailsDto } from './dto/update-employee-salary-details.dto';
import { QueryEmployeeSalaryDetailsDto } from './dto/query-employee-salary-details.dto';

@Controller('employee-salary-details')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class EmployeeSalaryDetailsController {
  constructor(private readonly service: EmployeeSalaryDetailsService) {}

  @Post()
  async create(@Body() dto: CreateEmployeeSalaryDetailsDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryEmployeeSalaryDetailsDto) {
    try {
      return await this.service.findAll(query);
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
    @Body() dto: UpdateEmployeeSalaryDetailsDto,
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
