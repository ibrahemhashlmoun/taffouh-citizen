import {
  IsEmail,
  IsNotEmpty,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Trim } from '../../common/trim.decorator';

export class RegisterDto {
  @Trim()
  @IsNotEmpty({ message: 'Full name is required' })
  @MaxLength(100)
  fullName: string;

  @Trim()
  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(150)
  email: string;

  @Trim()
  @Matches(/^\+?[0-9]{9,15}$/, { message: 'Enter a valid phone number' })
  phone: string;

  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @MaxLength(72)
  password: string;
}
