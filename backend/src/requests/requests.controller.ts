import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser, LoggedInUser } from '../auth/current-user.decorator';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { CasesFacade } from './cases.facade';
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
}
