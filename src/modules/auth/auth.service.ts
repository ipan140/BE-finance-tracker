import { AuthRepository } from './auth.repository';
import type { LoginInput, RegisterInput } from './auth.schema';

export class AuthService {
  constructor(private readonly repo = new AuthRepository()) {}

  async register(input: RegisterInput) {
    const existing = await this.repo.findByEmail(input.email);
    if (existing) {
      throw new Error('Email already registered');
    }

    const passwordHash = await Bun.password.hash(input.password);
    return this.repo.createUser({
      email: input.email,
      name: input.name,
      passwordHash,
    });
  }

  async validateLogin(input: LoginInput) {
    const user = await this.repo.findByEmail(input.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const valid = await Bun.password.verify(input.password, user.passwordHash);
    if (!valid) {
      throw new Error('Invalid email or password');
    }

    return { id: user.id, email: user.email, name: user.name };
  }

  async getProfile(userId: string) {
    return this.repo.findById(userId);
  }
}
