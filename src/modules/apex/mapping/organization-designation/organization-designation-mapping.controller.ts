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
import { OrganizationDesignationMappingService } from './organization-designation-mapping.service';
import { CreateOrganizationDesignationMappingDto } from './dto/create-organization-designation-mapping.dto';
import { UpdateOrganizationDesignationMappingDto } from './dto/update-organization-designation-mapping.dto';
import { QueryOrganizationDesignationMappingDto } from './dto/query-organization-designation-mapping.dto';
import { BulkUpsertOrganizationDesignationMappingDto } from './dto/bulk-upsert-organization-designation-mapping.dto';

@Controller('organization-designation-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationDesignationMappingController {
  constructor(
    private readonly service: OrganizationDesignationMappingService,
  ) {}

  @Post()
  async create(@Body() dto: CreateOrganizationDesignationMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(@Body() dto: BulkUpsertOrganizationDesignationMappingDto) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationDesignationMappingDto) {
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
    @Body() dto: UpdateOrganizationDesignationMappingDto,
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
