import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Trim } from '../../common/trim.decorator';
import { CaseStatus } from '../request.entity';

export class ChangeStatusDto {
  @IsEnum(CaseStatus, { message: 'Choose a valid status' })
  status: CaseStatus;

  @Trim()
  @IsOptional()
  @IsString()
  note?: string;
}
