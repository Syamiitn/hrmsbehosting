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
import { OrganizationJobTypeMappingService } from './organization-job-type-mapping.service';
import { CreateOrganizationJobTypeMappingDto } from './dto/create-organization-job-type-mapping.dto';
import { UpdateOrganizationJobTypeMappingDto } from './dto/update-organization-job-type-mapping.dto';
import { QueryOrganizationJobTypeMappingDto } from './dto/query-organization-job-type-mapping.dto';
import { BulkUpsertOrganizationJobTypeMappingDto } from './dto/bulk-upsert-organization-job-type-mapping.dto';

@Controller('organization-job-type-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationJobTypeMappingController {
  constructor(private readonly service: OrganizationJobTypeMappingService) {}

  @Post()
  async create(@Body() dto: CreateOrganizationJobTypeMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(
    @Body() dto: BulkUpsertOrganizationJobTypeMappingDto,
  ) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationJobTypeMappingDto) {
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
    @Body() dto: UpdateOrganizationJobTypeMappingDto,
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

