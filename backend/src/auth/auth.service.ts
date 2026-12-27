import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { compare, hash } from 'bcryptjs';
import { Repository } from 'typeorm';
import { Role, User } from '../users/user.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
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

  async login(data: LoginDto) {
    const user = await this.users.findOneBy({
      email: data.email.toLowerCase(),
    });

    if (!user || !(await compare(data.password, user.passwordHash))) {
      throw new UnauthorizedException('Email or password is wrong');
    }

    const token = await this.jwt.signAsync({ id: user.id, role: user.role });
    return { token, role: user.role };
  }
}
