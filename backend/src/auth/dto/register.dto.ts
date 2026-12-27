import {
  IsEmail,
  IsNotEmpty,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';

export class RegisterDto {
  @ApiProperty({ example: 'Ahmad Ali' })
  @Trim()
  @IsNotEmpty({ message: 'Full name is required' })
  @MaxLength(100)
  fullName: string;

  @ApiProperty({ example: 'ahmad@example.com' })
  @Trim()
  @IsEmail({}, { message: 'Enter a valid email' })
  @MaxLength(150)
  email: string;

  @ApiProperty({ example: '0591234567' })
  @Trim()
  @Matches(/^\+?[0-9]{9,15}$/, { message: 'Enter a valid phone number' })
  phone: string;

  @ApiProperty({ example: 'Citizen123' })
  @MinLength(8, { message: 'Password must be at least 8 characters' })
  @MaxLength(72)
  password: string;
}
