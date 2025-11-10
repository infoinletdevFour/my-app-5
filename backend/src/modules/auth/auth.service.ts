import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { FluxezService } from '../fluxez/fluxez.service';
import { RegisterDto } from './dto/register.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AuthService {
  constructor(
    private readonly fluxezService: FluxezService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    try {
      // Use Fluxez auth system for user validation
      const result = await this.fluxezService.signIn(email, password);
      if (result && result.user) {
        return result.user;
      }
      return null;
    } catch (error) {
      // If auth fails, return null (invalid credentials)
      return null;
    }
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async register(registerDto: RegisterDto) {
    const { email, password, name } = registerDto;

    try {
      // Use Fluxez auth system for user registration
      const result = await this.fluxezService.signUp(email, password, { name });

      if (result && result.user) {
        const payload = { email: result.user.email, sub: result.user.id };

        return {
          access_token: this.jwtService.sign(payload),
          user: result.user,
        };
      }

      throw new ConflictException('Registration failed');
    } catch (error) {
      if (error.message?.includes('already exists') || error.message?.includes('duplicate')) {
        throw new ConflictException('User with this email already exists');
      }
      throw error;
    }
  }
}
