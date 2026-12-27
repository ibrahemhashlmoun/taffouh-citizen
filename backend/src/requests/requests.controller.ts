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
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser, LoggedInUser } from '../auth/current-user.decorator';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { CasesFacade } from './cases.facade';
import { CreateReportDto } from './dto/create-report.dto';
import { CreateRequestDto } from './dto/create-request.dto';

@Controller()
@UseGuards(AuthGuard)
export class RequestsController {
  constructor(private readonly cases: CasesFacade) {}

  @Post('requests')
  @Roles(Role.CITIZEN)
  submitRequest(
    @CurrentUser() user: LoggedInUser,
    @Body() data: CreateRequestDto,
  ) {
    return this.cases.submitRequest(user.id, data);
  }

  @Post('reports')
  @Roles(Role.CITIZEN)
  submitReport(
    @CurrentUser() user: LoggedInUser,
    @Body() data: CreateReportDto,
  ) {
    return this.cases.submitReport(user.id, data);
  }

  @Get('requests/my')
  @Roles(Role.CITIZEN)
  getMyCases(@CurrentUser() user: LoggedInUser) {
    return this.cases.getMyCases(user.id);
  }

  @Get('requests/:id')
  getCase(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.cases.getCase(user, id);
  }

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
