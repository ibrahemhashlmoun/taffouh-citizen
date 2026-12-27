import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { RegisterDto } from '../../src/auth/dto/register.dto';

const validData = {
  fullName: 'Ahmad Ali',
  email: 'ahmad@test.ps',
  phone: '0591234567',
  password: 'Citizen123',
};

async function invalidFields(changes: object) {
  const data = plainToInstance(RegisterDto, { ...validData, ...changes });
  return (await validate(data)).map((error) => error.property);
}

describe('Register data rules', () => {
  it('accepts valid data', async () => {
    expect(await invalidFields({})).toEqual([]);
  });

  it('refuses a password shorter than 8 characters', async () => {
    expect(await invalidFields({ password: '1234567' })).toEqual(['password']);
  });

  it('refuses a name that has only spaces', async () => {
    expect(await invalidFields({ fullName: '   ' })).toEqual(['fullName']);
  });

  it('refuses a wrong email and phone', async () => {
    expect(await invalidFields({ email: 'ahmad', phone: 'abc' })).toEqual([
      'email',
      'phone',
    ]);
  });
});
