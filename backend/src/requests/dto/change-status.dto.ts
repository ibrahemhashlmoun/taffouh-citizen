import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';
import { CaseStatus } from '../request.entity';

export class ChangeStatusDto {
  @ApiProperty({ enum: CaseStatus, example: CaseStatus.UNDER_REVIEW })
  @IsEnum(CaseStatus, { message: 'Choose a valid status' })
  status: CaseStatus;

  @ApiPropertyOptional({ example: 'We are checking the documents' })
  @Trim()
  @IsOptional()
  @IsString()
  note?: string;
}
