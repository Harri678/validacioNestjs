import { Test, TestingModule } from '@nestjs/testing';
import { IceCreamsController } from './ice-creams.controller.js';
import { IceCreamsService } from './ice-creams.service.js';

describe('IceCreamsController', () => {
  let controller: IceCreamsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IceCreamsController],
      providers: [IceCreamsService],
    }).compile();

    controller = module.get<IceCreamsController>(IceCreamsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
