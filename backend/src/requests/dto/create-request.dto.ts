import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';

export class CreateRequestDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: 'Choose a service' })
  serviceId: number;

  @ApiProperty({ example: 'New house near the main school' })
  @Trim()
  @IsNotEmpty({ message: 'Details are required' })
  @IsString()
  details: string;
}
