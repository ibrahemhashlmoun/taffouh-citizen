import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';
import { ReportCategory } from '../request.entity';

// BR-11: a report must have a type, a description, and a location.
export class CreateReportDto {
  @ApiProperty({ enum: ReportCategory })
  @IsEnum(ReportCategory, { message: 'Choose the problem type' })
  category: ReportCategory;

  @ApiProperty({ example: 'The street light is broken' })
  @Trim()
  @IsNotEmpty({ message: 'Description is required' })
  @IsString()
  details: string;

  @ApiProperty({ example: 'Main street, near the mosque' })
  @Trim()
  @IsNotEmpty({ message: 'Location is required' })
  @MaxLength(255)
  location: string;
}
