import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { Role, User } from '../users/user.entity';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async register(data: RegisterDto) {
    const email = data.email.toLowerCase();

    if (await this.users.existsBy({ email })) {
      throw new ConflictException('This email is already used');
    }

    const user = await this.users.save({
      fullName: data.fullName,
      email,
      phone: data.phone,
      passwordHash: await hash(data.password, 10),
      role: Role.CITIZEN, // BR-02: registration creates citizens only
    });

    return { id: user.id, fullName: user.fullName, role: user.role };
  }
}
