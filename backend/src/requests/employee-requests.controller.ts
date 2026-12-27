import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { CasesFacade } from './cases.facade';

@Controller('employee/requests')
@UseGuards(AuthGuard)
@Roles(Role.EMPLOYEE)
export class EmployeeRequestsController {
  constructor(private readonly cases: CasesFacade) {}

  @Get()
  getAllCases() {
    return this.cases.getAllCases();
  }
}
