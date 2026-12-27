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
import { AddNoteDto } from './dto/add-note.dto';
import { ChangeStatusDto } from './dto/change-status.dto';

@ApiTags('Employee cases')
@ApiBearerAuth()
@ApiResponse({ status: 401, description: 'Not logged in' })
@ApiResponse({ status: 403, description: 'No permission' })
@Controller('employee/requests')
@UseGuards(AuthGuard)
@Roles(Role.EMPLOYEE)
export class EmployeeRequestsController {
  constructor(private readonly cases: CasesFacade) {}

  @ApiOperation({ summary: 'View all cases (employee)' })
  @ApiResponse({ status: 200, description: 'List of all cases' })
  @Get()
  getAllCases() {
    return this.cases.getAllCases();
  }

  @ApiOperation({ summary: 'Change the status of a case (employee)' })
  @ApiResponse({ status: 200, description: 'Status changed' })
  @ApiResponse({ status: 400, description: 'Invalid data' })
  @ApiResponse({ status: 404, description: 'Case not found' })
  @ApiResponse({ status: 409, description: 'Status change not allowed' })
  @Patch(':id/status')
  changeStatus(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: ChangeStatusDto,
  ) {
    return this.cases.changeStatus(user.id, id, data.status, data.note);
  }

  @ApiOperation({ summary: 'Add a note to a case (employee)' })
  @ApiResponse({ status: 201, description: 'Note saved' })
  @ApiResponse({ status: 400, description: 'The note is empty' })
  @ApiResponse({ status: 404, description: 'Case not found' })
  @Post(':id/notes')
  addNote(
    @CurrentUser() user: LoggedInUser,
    @Param('id', ParseIntPipe) id: number,
    @Body() data: AddNoteDto,
  ) {
    return this.cases.addNote(user.id, id, data.note);
  }
}
