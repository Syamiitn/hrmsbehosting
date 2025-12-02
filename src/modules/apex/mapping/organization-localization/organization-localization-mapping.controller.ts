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
import { OrganizationLocalizationMappingService } from './organization-localization-mapping.service';
import { CreateOrganizationLocalizationMappingDto } from './dto/create-organization-localization-mapping.dto';
import { UpdateOrganizationLocalizationMappingDto } from './dto/update-organization-localization-mapping.dto';
import { QueryOrganizationLocalizationMappingDto } from './dto/query-organization-localization-mapping.dto';
import { BulkUpsertOrganizationLocalizationMappingDto } from './dto/bulk-upsert-organization-localization-mapping.dto';

@Controller('organization-localization-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationLocalizationMappingController {
  constructor(
    private readonly service: OrganizationLocalizationMappingService,
  ) {}

  @Post()
  async create(@Body() dto: CreateOrganizationLocalizationMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(
    @Body() dto: BulkUpsertOrganizationLocalizationMappingDto,
  ) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationLocalizationMappingDto) {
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
    @Body() dto: UpdateOrganizationLocalizationMappingDto,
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

