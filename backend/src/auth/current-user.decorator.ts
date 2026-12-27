import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from '../users/user.entity';

export interface LoggedInUser {
  id: number;
  role: Role;
}

// Gives the controller the user that AuthGuard read from the token.
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): LoggedInUser =>
    context.switchToHttp().getRequest().user,
);
