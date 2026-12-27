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
import { Trim } from '../../common/trim.decorator';

export class SaveServiceDto {
  @Trim()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100)
  name: string;

  @Trim()
  @IsOptional()
  @IsString()
  description?: string;

  @Trim()
  @IsNotEmpty({ message: 'Required documents are required' })
  @IsString()
  requiredDocuments: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Enter valid fees' })
  @Min(0)
  @Max(999999)
  fees: number;

  @IsInt({ message: 'Duration must be a whole number of days' })
  @Min(1)
  @Max(365)
  durationDays: number;
}
