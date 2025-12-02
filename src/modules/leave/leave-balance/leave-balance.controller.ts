import {
  Body,
  Controller,
  Delete,
  Get,
  InternalServerErrorException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { getAllowedFields } from 'src/common/utils/get-allowed-fields';
import { FieldSelectPipe } from 'src/common/pipes/field-select.pipe';
import { LeaveBalanceService } from './leave-balance.service';
import { CreateLeaveBalanceDto } from './dto/create-leave-balance.dto';
import { UpdateLeaveBalanceDto } from './dto/update-leave-balance.dto';
import { QueryLeaveBalanceDto } from './dto/query-leave-balance.dto';
import { LeaveBalance } from './entities/leave-balance.entity';
import { DataSource } from 'typeorm';
import { AdjustLeaveBalanceDto } from './dto/adjust-leave-balance.dto';
import { ConvertLeaveBalanceDto } from './dto/convert-leave-balance.dto';
import { Req } from '@nestjs/common';

@Controller('leave-balances')
export class LeaveBalanceController {
  constructor(private readonly service: LeaveBalanceService,
    private readonly dataSource: DataSource,
  ) {}

  @Post()
  create(@Body() dto: CreateLeaveBalanceDto) {
    try{
    return this.service.create(dto);
    }catch (err) {
      throw err;
    }
  }
  @Get()
  find() {
    try{
    return this.service.find();
    }catch (err) {
      throw err;
    }
  }

  @Get("findAll")
  async findAll(
    @Query() query: QueryLeaveBalanceDto,
    @Req() req
  ) {
    try {
      //  If logged-in user is HR → force filter by their HR ID
      if (req.user?.role === 'hr') {
        query.hrId = req.user.id;
      }
      return await this.service.findAll(query);

    } catch (err) {
      throw err;
    }
  }


  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    try{
    return this.service.findOne(id);
    }catch (err) {
      throw err;
    }
  }

  @Put()
  update(@Body() dto: UpdateLeaveBalanceDto) {
    try{
    return this.service.update(dto);
    }catch (err) {
      throw err;
    }
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    try{
    return this.service.remove(id);
    }catch (err) {
      throw err;
    }
  }

  //new changes

  @Patch('adjust')
  async adjustLeaveBalance(@Body() dto: AdjustLeaveBalanceDto) {
    try {
      return await this.service.adjustBalance(dto);
    } catch (err) {
      throw err;
    }
  }

  @Patch('convert')
convertLeaveBalance(
  @Body() dto: ConvertLeaveBalanceDto,
) {
  try {
    return this.service.convert(dto);
  } catch (err) {
    throw err;
  }
}

@Get('team-summary/:managerId')
async getTeamSummary(@Param('managerId') managerId: string) {
  return this.service.getTeamSummary(managerId);
}

}

