import { AuthService } from './auth.service';
import type { LoginInput, RegisterInput } from './auth.schema';

type JwtSigner = {
  sign: (payload: Record<string, string>) => Promise<string>;
};

export class AuthController {
  constructor(private readonly service = new AuthService()) {}

  async register(body: RegisterInput, jwt: JwtSigner) {
    const user = await this.service.register(body);
    const token = await jwt.sign({ sub: user.id, email: user.email });
    return { success: true, data: { user, token } };
  }

  async login(body: LoginInput, jwt: JwtSigner) {
    const user = await this.service.validateLogin(body);
    const token = await jwt.sign({ sub: user.id, email: user.email });
    return { success: true, data: { user, token } };
  }

  async me(userId: string) {
    const user = await this.service.getProfile(userId);
    return { success: true, data: user };
  }
}
