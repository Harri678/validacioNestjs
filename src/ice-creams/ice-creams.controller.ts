import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IceCreamsService } from './ice-creams.service.js';
import { CreateIceCreamDto } from './dto/create-ice-cream.dto.js';
import { UpdateIceCreamDto } from './dto/update-ice-cream.dto.js';

@Controller('ice-creams')
export class IceCreamsController {
  constructor(private readonly iceCreamsService: IceCreamsService) {}

  @Post()
  create(@Body() createIceCreamDto: CreateIceCreamDto) {
    return this.iceCreamsService.create(createIceCreamDto);
  }

  @Get()
  findAll() {
    return this.iceCreamsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.iceCreamsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIceCreamDto: UpdateIceCreamDto) {
    return this.iceCreamsService.update(+id, updateIceCreamDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.iceCreamsService.remove(+id);
  }
}
