import { UnauthorizedException } from '@nestjs/common';
import { hash } from 'bcryptjs';
import { AuthService } from '../../src/auth/auth.service';
import { Role } from '../../src/users/user.entity';

describe('AuthService', () => {
  // Mocks replace the database and the token library.
  const users = { existsBy: jest.fn(), save: jest.fn(), findOneBy: jest.fn() };
  const jwt = { signAsync: jest.fn().mockResolvedValue('token') };
  const service = new AuthService(users as never, jwt as never);

  it('hashes the password and creates a citizen', async () => {
    users.existsBy.mockResolvedValue(false);
    users.save.mockImplementation(async (user) => ({ id: 1, ...user }));

    const result = await service.register({
      fullName: 'Ahmad Ali',
      email: 'Ahmad@Test.ps',
      phone: '0591234567',
      password: 'Citizen123',
    });

    const saved = users.save.mock.calls[0][0];
    expect(saved.passwordHash).not.toBe('Citizen123');
    expect(saved.email).toBe('ahmad@test.ps');
    expect(result.role).toBe(Role.CITIZEN);
  });

  it('returns a token when the password is correct', async () => {
    users.findOneBy.mockResolvedValue({
      id: 1,
      role: Role.CITIZEN,
      passwordHash: await hash('Citizen123', 4),
    });

    const result = await service.login({
      email: 'ahmad@test.ps',
      password: 'Citizen123',
    });
    expect(result).toEqual({ token: 'token', role: Role.CITIZEN });
  });

  it('refuses a wrong password', async () => {
    users.findOneBy.mockResolvedValue({
      id: 1,
      role: Role.CITIZEN,
      passwordHash: await hash('Citizen123', 4),
    });

    await expect(
      service.login({ email: 'ahmad@test.ps', password: 'wrong' }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
