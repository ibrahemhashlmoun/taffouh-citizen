import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { SaveServiceDto } from './dto/save-service.dto';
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

  create(data: SaveServiceDto) {
    return this.services.save(data);
  }

  async update(id: number, data: SaveServiceDto) {
    const service = await this.findOne(id);
    return this.services.save({ ...service, ...data });
  }

  async remove(id: number) {
    await this.findOne(id);
    try {
      await this.services.delete(id);
    } catch (error) {
      // BR-13: the database refuses to delete a service that has requests.
      if (error instanceof QueryFailedError) {
        throw new ConflictException('This service has requests');
      }
      throw error;
    }
  }
}
