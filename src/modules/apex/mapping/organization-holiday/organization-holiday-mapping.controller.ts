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
import { OrganizationHolidayMappingService } from './organization-holiday-mapping.service';
import { CreateOrganizationHolidayMappingDto } from './dto/create-organization-holiday-mapping.dto';
import { UpdateOrganizationHolidayMappingDto } from './dto/update-organization-holiday-mapping.dto';
import { QueryOrganizationHolidayMappingDto } from './dto/query-organization-holiday-mapping.dto';
import { BulkUpsertOrganizationHolidayMappingDto } from './dto/bulk-upsert-organization-holiday-mapping.dto';

@Controller('organization-holiday-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationHolidayMappingController {
  constructor(
    private readonly service: OrganizationHolidayMappingService,
  ) {}

  @Post()
  async create(@Body() dto: CreateOrganizationHolidayMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(@Body() dto: BulkUpsertOrganizationHolidayMappingDto) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationHolidayMappingDto) {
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
    @Body() dto: UpdateOrganizationHolidayMappingDto,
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

