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
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { SaveServiceDto } from './dto/save-service.dto';
import { ServicesService } from './services.service';

@ApiTags('Services')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'Not logged in' })
@ApiResponse({ status: 403, description: 'No permission' })
@Controller('services')
@UseGuards(AuthGuard)
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @ApiOperation({ summary: 'View all services (citizen and employee)' })
  @ApiResponse({ status: 200, description: 'List of services' })
  @Get()
  @Roles(Role.CITIZEN, Role.EMPLOYEE)
  findAll() {
    return this.servicesService.findAll();
  }

  @ApiOperation({ summary: 'Add a service (employee)' })
  @ApiResponse({ status: 201, description: 'Service added' })
  @ApiResponse({ status: 400, description: 'Invalid data' })
  @Post()
  @Roles(Role.EMPLOYEE)
  create(@Body() data: SaveServiceDto) {
    return this.servicesService.create(data);
  }

  @ApiOperation({ summary: 'Edit a service (employee)' })
  @ApiResponse({ status: 200, description: 'Service updated' })
  @ApiResponse({ status: 400, description: 'Invalid data' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @Put(':id')
  @Roles(Role.EMPLOYEE)
  update(@Param('id', ParseIntPipe) id: number, @Body() data: SaveServiceDto) {
    return this.servicesService.update(id, data);
  }

  @ApiOperation({ summary: 'Delete a service (employee)' })
  @ApiResponse({ status: 204, description: 'Service deleted' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @ApiResponse({ status: 409, description: 'The service has requests' })
  @Delete(':id')
  @HttpCode(204)
  @Roles(Role.EMPLOYEE)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.remove(id);
  }
}
