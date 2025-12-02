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
import { AttendanceTimeEntryService } from './attendance-time-entry.service';
import { CreateAttendanceTimeEntryDto } from './dto/create-attendance-time-entry.dto';
import { UpdateAttendanceTimeEntryDto } from './dto/update-attendance-time-entry.dto';
import { QueryAttendanceTimeEntryDto } from './dto/query-attendance-time-entry.dto';

@Controller('attendance-time-entries')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class AttendanceTimeEntryController {
  constructor(private readonly service: AttendanceTimeEntryService) {}

  @Post()
  async create(@Body() dto: CreateAttendanceTimeEntryDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  async findAll(@Query() query: QueryAttendanceTimeEntryDto) {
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
    @Body() dto: UpdateAttendanceTimeEntryDto,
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
