import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { ApiTags } from '@nestjs/swagger';

import { CoursService } from './cours.service.js';
import { CreateCoursDto } from './dto/create-cours.dto.js';
import { UpdateCoursDto } from './dto/update-cours.dto.js';

@ApiTags('cours')
@Controller('cours')
export class CoursController {

  constructor(
    private readonly service: CoursService
  ) {}

  @Post()
  create(@Body() dto: CreateCoursDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoursDto
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}