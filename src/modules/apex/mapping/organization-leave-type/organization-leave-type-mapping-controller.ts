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
import { OrganizationLeaveTypeMappingService } from './organization-leave-type-mapping.service';
import { BulkUpsertOrganizationLeaveTypeMappingDto } from './dto/bulk-upsert-organization-leave-type-mapping.dto';
import { CreateOrganizationLeaveTypeMappingDto } from './dto/create-organization-leave-type-mapping.dto';
import { UpdateOrganizationLeaveTypeMappingDto } from './dto/update-organization-leave-type-mapping.dto';
import { QueryOrganizationLeaveTypeMappingDto } from './dto/query-organization-leave-type-mapping.dto';


@Controller('organization-leave-type-mappings')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class OrganizationLeaveTypeMappingController {
  constructor(private readonly service: OrganizationLeaveTypeMappingService) {}

  @Post()
  async create(@Body() dto: CreateOrganizationLeaveTypeMappingDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Post('bulk-upsert')
  async bulkUpsert(
    @Body() dto: BulkUpsertOrganizationLeaveTypeMappingDto,
  ) {
    try {
      return await this.service.bulkUpsert(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryOrganizationLeaveTypeMappingDto) {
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
    @Body() dto: UpdateOrganizationLeaveTypeMappingDto,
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

