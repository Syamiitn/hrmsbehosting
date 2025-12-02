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
import { LocalizationService } from './localization.service';
import { CreateLocalizationDto } from './dto/create-localization.dto';
import { UpdateLocalizationDto } from './dto/update-localization.dto';
import { QueryLocalizationDto } from './dto/query-localization.dto';

@Controller('localizations')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class LocalizationController {
  constructor(private readonly service: LocalizationService) {}

  @Post()
  async create(@Body() dto: CreateLocalizationDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryLocalizationDto) {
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
  async update(@Param('id') id: string, @Body() dto: UpdateLocalizationDto) {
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
