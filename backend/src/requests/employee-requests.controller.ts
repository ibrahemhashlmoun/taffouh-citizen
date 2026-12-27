import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { CurrentUser, LoggedInUser } from '../auth/current-user.decorator';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/user.entity';
import { CasesFacade } from './cases.facade';
import { AddNoteDto } from './dto/add-note.dto';
import { ChangeStatusDto } from './dto/change-status.dto';

@Controller('employee/requests')
@UseGuards(AuthGuard)
@Roles(Role.EMPLOYEE)
export class EmployeeRequestsController {
  constructor(private readonly cases: CasesFacade) {}

  @Get()
  getAllCases() {
    return this.cases.getAllCases();
  }

  @Patch(':id/status')
  changeStatus(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: ChangeStatusDto,
  ) {
    return this.cases.changeStatus(user.id, id, data.status, data.note);
  }

  @Post(':id/notes')
  addNote(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: AddNoteDto,
  ) {
    return this.cases.addNote(user.id, id, data.note);
  }
}
