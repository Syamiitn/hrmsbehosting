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
import { OrganizationShiftMappingService } from './organization-shift-mapping.service';
import { CreateOrganizationShiftMappingDto } from './dto/create-organization-shift-mapping.dto';
import { UpdateOrganizationShiftMappingDto } from './dto/update-organization-shift-mapping.dto';
import { QueryOrganizationShiftMappingDto } from './dto/query-organization-shift-mapping.dto';
import { BulkUpsertOrganizationShiftMappingDto } from './dto/bulk-upsert-organization-shift-mapping.dto';

@Controller('organization-shift-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationShiftMappingController {
  constructor(private readonly service: OrganizationShiftMappingService) {}

  @Post()
  async create(@Body() dto: CreateOrganizationShiftMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(
    @Body() dto: BulkUpsertOrganizationShiftMappingDto,
  ) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationShiftMappingDto) {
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
    @Body() dto: UpdateOrganizationShiftMappingDto,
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

