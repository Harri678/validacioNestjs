import { Injectable } from '@nestjs/common';
import { CreateIceCreamDto } from './dto/create-ice-cream.dto.js';
import { UpdateIceCreamDto } from './dto/update-ice-cream.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class IceCreamsService {
  constructor(private readonly db: PrismaService){}

  create(createIceCreamDto: CreateIceCreamDto) {
    return this.db.iceCream.create({data: createIceCreamDto})
  }

  findAll() {
    return `This action returns all iceCreams`;
  }

  findOne(id: number) {
    return `This action returns a #${id} iceCream`;
  }

  update(id: number, updateIceCreamDto: UpdateIceCreamDto) {
    return `This action updates a #${id} iceCream`;
  }

  remove(id: number) {
    return `This action removes a #${id} iceCream`;
  }
}
