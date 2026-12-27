import { SetMetadata } from '@nestjs/common';
import { Role } from '../users/user.entity';

export const ROLES_KEY = 'roles';

// Example: @Roles(Role.EMPLOYEE) allows employees only.
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
