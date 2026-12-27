import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Trim } from '../../common/trim.decorator';

export class AddNoteDto {
  @ApiProperty({ example: 'The team will visit the location tomorrow' })
  @Trim()
  @IsNotEmpty({ message: 'Write the note first' })
  @IsString()
  note: string;
}
