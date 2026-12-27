import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { SaveServiceDto } from './dto/save-service.dto';
import { ServicesService } from './services.service';

@Controller('services')
@UseGuards(AuthGuard)
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @Roles(Role.CITIZEN, Role.EMPLOYEE)
  findAll() {
    return this.servicesService.findAll();
  }

  @Post()
  @Roles(Role.EMPLOYEE)
  create(@Body() data: SaveServiceDto) {
    return this.servicesService.create(data);
  }

  @Put(':id')
  @Roles(Role.EMPLOYEE)
  update(@Param('id', ParseIntPipe) id: number, @Body() data: SaveServiceDto) {
    return this.servicesService.update(id, data);
  }

  @Delete(':id')
  @HttpCode(204)
  @Roles(Role.EMPLOYEE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.remove(id);
  }
}
