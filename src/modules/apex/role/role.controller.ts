import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { RoleService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  create(@Body() dto: CreateRoleDto) {
    try {
      console.log('Creating role with data:', dto);
      return this.roleService.create(dto);
    } catch (error) {
      throw error;
    }
  }

  @Get()
  findAll() {
    try{
    return this.roleService.findAll();
    }
    catch (error) {
      throw error;
    }
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    try{
    return this.roleService.findOne(id);
    }catch (error) {
      throw error;
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRoleDto) {
    try{
    return this.roleService.update(id, dto);
    }catch (error) {
      throw error;
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    try{
    return this.roleService.remove(id);
    }catch (error) {
      throw error;
    }
  }
}
