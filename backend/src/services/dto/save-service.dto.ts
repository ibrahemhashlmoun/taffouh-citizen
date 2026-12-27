import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';

export class SaveServiceDto {
  @ApiProperty({ example: 'Water Subscription' })
  @Trim()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({ example: 'Connect a house to the water network' })
  @Trim()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'ID card copy' })
  @Trim()
  @IsNotEmpty({ message: 'Required documents are required' })
  @IsString()
  requiredDocuments: string;

  @ApiProperty({ example: 150 })
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Enter valid fees' })
  @Min(0)
  @Max(999999)
  fees: number;

  @ApiProperty({ example: 7 })
  @IsInt({ message: 'Duration must be a whole number of days' })
  @Min(1)
  @Max(365)
  durationDays: number;
}
