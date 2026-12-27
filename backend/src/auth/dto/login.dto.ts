import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';

export class LoginDto {
  @ApiProperty({ example: 'ahmad@example.com' })
  @Trim()
  @IsEmail({}, { message: 'Enter a valid email' })
  email: string;

  @ApiProperty({ example: 'Citizen123' })
  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}
