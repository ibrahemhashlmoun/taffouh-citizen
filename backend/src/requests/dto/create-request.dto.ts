import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { Trim } from '../../common/trim.decorator';

export class CreateRequestDto {
  @IsInt({ message: 'Choose a service' })
  serviceId: number;

  @Trim()
  @IsNotEmpty({ message: 'Details are required' })
  @IsString()
  details: string;
}
