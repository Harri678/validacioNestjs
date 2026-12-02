import { Test, TestingModule } from '@nestjs/testing';
import { IceCreamsService } from './ice-creams.service.js';

describe('IceCreamsService', () => {
  let service: IceCreamsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IceCreamsService],
    }).compile();

    service = module.get<IceCreamsService>(IceCreamsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
