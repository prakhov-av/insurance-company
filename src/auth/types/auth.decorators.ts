import { CustomDecorator, SetMetadata } from '@nestjs/common';
import { Role } from '../../users/enums/role.enum';

export const IS_PUBLIC_KEY: string = 'isPublic';

export const Public: () => CustomDecorator = (): CustomDecorator =>
  SetMetadata(IS_PUBLIC_KEY, true);

export const ROLES_KEY: string = 'roles';

export const Roles: (...role: Role[]) => CustomDecorator = (
  ...roles: Role[]
): CustomDecorator => SetMetadata(ROLES_KEY, roles);
