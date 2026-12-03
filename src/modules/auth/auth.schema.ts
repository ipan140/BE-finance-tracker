import { t } from 'elysia';

export const registerBody = t.Object({
  email: t.String({ format: 'email' }),
  name: t.String({ minLength: 2 }),
  password: t.String({ minLength: 6 }),
});

export const loginBody = t.Object({
  email: t.String({ format: 'email' }),
  password: t.String({ minLength: 1 }),
});

export type RegisterInput = typeof registerBody.static;
export type LoginInput = typeof loginBody.static;
