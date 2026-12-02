import { Module } from '@nestjs/common';
import { IceCreamsService } from './ice-creams.service.js';
import { IceCreamsController } from './ice-creams.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [IceCreamsController],
  providers: [IceCreamsService],
})
export class IceCreamsModule {}
