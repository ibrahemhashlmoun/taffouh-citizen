import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { Trim } from '../../common/trim.decorator';

export class LoginDto {
  @Trim()
  @IsEmail({}, { message: 'Enter a valid email' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  password: string;
}
