import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import { ApiTags } from '@nestjs/swagger';

import { InscriptionsService } from './inscriptions.service.js';

import { CreateInscriptionDto } from
  './dto/create-inscription.dto.js';

@ApiTags('inscriptions')
@Controller('inscriptions')
export class InscriptionsController {

  constructor(
    private readonly service: InscriptionsService
  ) {}

  @Post()
  create(@Body() dto: CreateInscriptionDto) {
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

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}