import { Elysia } from 'elysia';
import { AuthController } from './auth.controller';
import { authGuard, jwtPlugin } from './auth.guard';
import { loginBody, registerBody } from './auth.schema';

const controller = new AuthController();

export const authRoutes = new Elysia({ prefix: '/auth' })
  .use(jwtPlugin)
  .post('/register', ({ body, jwt }) => controller.register(body, jwt), {
    body: registerBody,
  })
  .post('/login', ({ body, jwt }) => controller.login(body, jwt), {
    body: loginBody,
  })
  .use(authGuard)
  .get('/me', ({ user }) => controller.me(user.id));
