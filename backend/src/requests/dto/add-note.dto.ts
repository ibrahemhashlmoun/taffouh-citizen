import { IsNotEmpty, IsString } from 'class-validator';
import { Trim } from '../../common/trim.decorator';

export class AddNoteDto {
  @Trim()
  @IsNotEmpty({ message: 'Write the note first' })
  @IsString()
  note: string;
}
