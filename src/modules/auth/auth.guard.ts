import { jwt } from '@elysiajs/jwt';
import { Elysia } from 'elysia';

export const jwtPlugin = jwt({
  name: 'jwt',
  secret: process.env.JWT_SECRET ?? 'dev-secret-change-me',
});

export const authGuard = new Elysia({ name: 'auth-guard' })
  .use(jwtPlugin)
  .derive({ as: 'scoped' }, async ({ headers, jwt, set }) => {
    const authHeader = headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      set.status = 401;
      throw new Error('Unauthorized: Missing bearer token');
    }

    const token = authHeader.slice(7);
    const payload = await jwt.verify(token);
    if (!payload || typeof payload.sub !== 'string') {
      set.status = 401;
      throw new Error('Unauthorized: Invalid or expired token');
    }

    return {
      user: {
        id: payload.sub,
        email: String(payload.email ?? ''),
      },
    };
  });
