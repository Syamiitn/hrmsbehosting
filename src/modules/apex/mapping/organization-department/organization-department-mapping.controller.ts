import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { OrganizationDepartmentMappingService } from './organization-department-mapping.service';
import { CreateOrganizationDepartmentMappingDto } from './dto/create-organization-department-mapping.dto';
import { UpdateOrganizationDepartmentMappingDto } from './dto/update-organization-department-mapping.dto';
import { QueryOrganizationDepartmentMappingDto } from './dto/query-organization-department-mapping.dto';
import { BulkUpsertOrganizationDepartmentMappingDto } from './dto/bulk-upsert-organization-department-mapping.dto';

@Controller('organization-department-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationDepartmentMappingController {
  constructor(private readonly service: OrganizationDepartmentMappingService) {}

  @Post()
  async create(@Body() dto: CreateOrganizationDepartmentMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(
    @Body() dto: BulkUpsertOrganizationDepartmentMappingDto,
  ) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
       throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationDepartmentMappingDto) {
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
    @Body() dto: UpdateOrganizationDepartmentMappingDto,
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

