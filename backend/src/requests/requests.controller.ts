import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser, LoggedInUser } from '../auth/current-user.decorator';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { CasesFacade } from './cases.facade';
import { CreateReportDto } from './dto/create-report.dto';
import { CreateRequestDto } from './dto/create-request.dto';

@ApiTags('Citizen cases')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'Not logged in' })
@ApiResponse({ status: 403, description: 'No permission' })
@Controller()
@UseGuards(AuthGuard)
export class RequestsController {
  constructor(private readonly cases: CasesFacade) {}

  @ApiOperation({ summary: 'Submit a service request (citizen)' })
  @ApiResponse({ status: 201, description: 'Request saved' })
  @ApiResponse({ status: 400, description: 'Invalid data' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  @Post('requests')
  @Roles(Role.CITIZEN)
  submitRequest(
    @CurrentUser() user: LoggedInUser,
    @Body() data: CreateRequestDto,
  ) {
    return this.cases.submitRequest(user.id, data);
  }

  @ApiOperation({ summary: 'Report a problem (citizen)' })
  @ApiResponse({ status: 201, description: 'Report saved' })
  @ApiResponse({ status: 400, description: 'Invalid data' })
  @Post('reports')
  @Roles(Role.CITIZEN)
  submitReport(
    @CurrentUser() user: LoggedInUser,
    @Body() data: CreateReportDto,
  ) {
    return this.cases.submitReport(user.id, data);
  }

  @ApiOperation({ summary: 'View my cases (citizen)' })
  @ApiResponse({ status: 200, description: 'List of my cases' })
  @Get('requests/my')
  @Roles(Role.CITIZEN)
  getMyCases(@CurrentUser() user: LoggedInUser) {
    return this.cases.getMyCases(user.id);
  }

  @ApiOperation({ summary: 'View one case (owner or employee)' })
  @ApiResponse({ status: 200, description: 'Case details and history' })
  @ApiResponse({ status: 404, description: 'Case not found' })
  @Get('requests/:id')
  getCase(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.cases.getCase(user, id);
  }

  @ApiOperation({ summary: 'Cancel a Submitted case (owner)' })
  @ApiResponse({ status: 204, description: 'Case cancelled' })
  @ApiResponse({ status: 404, description: 'Case not found' })
  @ApiResponse({ status: 409, description: 'The case is not Submitted' })
  @Delete('requests/:id')
  @HttpCode(204)
  @Roles(Role.CITIZEN)
  cancelCase(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.cases.cancelCase(user, id);
  }
}
