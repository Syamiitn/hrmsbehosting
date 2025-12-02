import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { AttendanceCorrectionService } from './attendance-correction.service';
import { CreateAttendanceCorrectionDto } from './dto/create-attendance-correction.dto';
import { UpdateAttendanceCorrectionDto } from './dto/update-attendance-correction.dto';
import { SubmitAttendanceCorrectionDto } from './dto/submit-attendance-correction.dto';
import { QueryAttendanceCorrectionDto } from './dto/query-attendance-correction.dto';
import { ReviewAttendanceCorrectionDto } from './dto/review-attendance-correction.dto';
import { CancelAttendanceCorrectionDto } from './dto/cancel-attendance-correction.dto';

@Controller('attendance/corrections')
export class AttendanceCorrectionController {
  constructor(
    private readonly service: AttendanceCorrectionService,
  ) {}

  @Post()
  create(@Body() dto: CreateAttendanceCorrectionDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryAttendanceCorrectionDto) {
    return this.service.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAttendanceCorrectionDto,
  ) {
    return this.service.update(id, dto);
  }

  @Post(':id/submit')
  submit(
    @Param('id') id: string,
    @Body() dto: SubmitAttendanceCorrectionDto,
  ) {
    return this.service.submit(id, dto);
  }

  @Post(':id/review')
  review(
    @Param('id') id: string,
    @Body() dto: ReviewAttendanceCorrectionDto,
  ) {
    return this.service.review(id, dto);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id') id: string,
    @Body() dto: CancelAttendanceCorrectionDto,
  ) {
    return this.service.cancel(id, dto);
  }
}
