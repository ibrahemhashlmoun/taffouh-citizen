import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../common/trim.decorator';
import { ReportCategory } from '../request.entity';

// BR-11: a report must have a type, a description, and a location.
export class CreateReportDto {
  @IsEnum(ReportCategory, { message: 'Choose the problem type' })
  category: ReportCategory;

  @Trim()
  @IsNotEmpty({ message: 'Description is required' })
  @IsString()
  details: string;

  @Trim()
  @IsNotEmpty({ message: 'Location is required' })
  @MaxLength(255)
  location: string;
}
