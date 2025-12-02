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
import { ExitChecklistMasterService } from './exit-checklist-master.service';
import { CreateExitChecklistMasterDto } from './dto/create-exit-checklist-master.dto';
import { UpdateExitChecklistMasterDto } from './dto/update-exit-checklist-master.dto';
import { QueryExitChecklistMasterDto } from './dto/query-exit-checklist-master.dto';

@Controller('exit-checklist-masters')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class ExitChecklistMasterController {
  constructor(private readonly service: ExitChecklistMasterService) {}

  @Post()
  async create(@Body() dto: CreateExitChecklistMasterDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryExitChecklistMasterDto) {
    try {
      return await this.service.findAll(query);
    } catch (err) {
      throw err;
    }
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: string) {
    try {
      return await this.service.findOne(id);
    } catch (err) {
      throw err;
    }
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: string,
    @Body() dto: UpdateExitChecklistMasterDto,
  ) {
    try {
      return await this.service.update(id, dto);
    } catch (err) {
      throw err;
    }
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: string) {
    try {
      await this.service.remove(id);
    } catch (err) {
      throw err;
    }
  }
}
