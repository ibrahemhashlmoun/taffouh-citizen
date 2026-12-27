import { Transform } from 'class-transformer';

// Removes spaces from the start and the end of the text.
export function Trim() {
  return Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  );
}
