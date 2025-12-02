import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  InternalServerErrorException,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { QueryUserDto } from './dto/query-user.dto';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { User, UserRole } from './entities/user.entity';
import { FieldSelectPipe } from 'src/common/pipes/field-select.pipe';
import { getAllowedFields } from 'src/common/utils/get-allowed-fields';
import { DataSource } from 'typeorm';



@Controller('users')
// @UseGuards(JwtAuthGuard, RolesGuard)
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
export class UserController {
  constructor(
    private readonly service: UserService,
    private readonly dataSource: DataSource,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.HR)
  async create(@Body() dto: CreateUserDto) {
    try {
      return await this.service.create(dto);
    } catch (err) {
      throw err;
    }
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.HR)
  async findAll(
    @Query() query: QueryUserDto,
    @Query('fields') fields?: string,
  ) {
    try {
      const allowed = getAllowedFields(User, this.dataSource);
      const pipe = new FieldSelectPipe(allowed);
      const selected = pipe.transform(fields);
      return await this.service.findAll(query, selected);
    } catch (err) {
      throw err;
    }
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.MANAGER, UserRole.HR)
  async findOne(@Param('id') id: string) {
    try {
      return await this.service.findOne(id);
    } catch (err) {
      throw err;
    }
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ) {
    try {
      return await this.service.update(id, dto);
    } catch (err) {
      throw err;
    }
  }

  @Delete(':id')
  @HttpCode(204)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string) {
    try {
      await this.service.remove(id);
    } catch (err) {
      throw err;
    }
  }
}
