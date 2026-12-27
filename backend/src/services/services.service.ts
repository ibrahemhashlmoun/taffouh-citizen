import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MunicipalService } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(MunicipalService)
    private readonly services: Repository<MunicipalService>,
  ) {}

  findAll() {
    return this.services.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const service = await this.services.findOneBy({ id });
    if (!service) {
      throw new NotFoundException('Service not found');
    }
    return service;
  }
}
