import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { QueryEmployeeDto } from './dto/query-employee.dto';
import { getAllowedFields } from 'src/common/utils/get-allowed-fields';
import { FieldSelectPipe } from 'src/common/pipes/field-select.pipe';
import { Employee } from './entities/employee.entity';
import { DataSource } from 'typeorm';

@Controller('employees')
export class EmployeeController {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly dataSource: DataSource,
  ) {}

  @Get('sequence')
  async getSequenceNumber(
    @Query('isCustom') isCustom: string,
    @Query('sequenceNumber') sequenceNumber?: string,
  ) {
    try {
      const isCustomFlag = isCustom === 'true';
      const parsedSequence = sequenceNumber
        ? Number(sequenceNumber)
        : undefined;

      const result = await this.employeeService.findSequenceNumber(
        isCustomFlag,
        parsedSequence,
      );

      return isCustomFlag
        ? {
            isTaken: result,
            sequenceNumber: parsedSequence,
            message: result
              ? 'Sequence number is already taken'
              : 'Sequence number is available',
          }
        : {
            sequenceNumber: result,
            message: 'Next available system-generated sequence number',
          };
    } catch (error) {
      throw error;
    }
  }
  @Get("findDashboard")
  async findDashboardData(){
     try {  
      return await this.employeeService.findDashboardData();
    } catch (error) {
      throw  error;
    }
  }

  @Post()
  async create(@Body() createEmployeeDto: CreateEmployeeDto) {
    try {
      const data = await this.employeeService.create(createEmployeeDto);
      return { message: 'successfully created.', data: data };
    } catch (error) {
      throw error;
    }
  }

  @Get()
  async getAll() {
    try {  
      return await this.employeeService.getAll();
    } catch (error) {
      throw  error;
    }
  }

  @Get('/find')
  async findAll(
    @Query() query: QueryEmployeeDto,
    @Query('fields') fields?: string,
  ) {
    try {
      const allowed = getAllowedFields(Employee, this.dataSource);
      console.log(allowed,111111111111)
      const pipe = new FieldSelectPipe(allowed);
      const selected = pipe.transform(fields); 
       console.log(allowed,111111111111,selected,query)     
      return await this.employeeService.findAll(query,selected);
    } catch (error) {
      throw  error;
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.employeeService.findOne(id);
    } catch (error) {
      throw error;
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateEmployeeDto: UpdateEmployeeDto,
  ) {
    try {
      return await this.employeeService.update(id, updateEmployeeDto);
    } catch (error) {
      throw error;
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.employeeService.remove(id);
    } catch (error) {
      throw error;
    }
  }
}
