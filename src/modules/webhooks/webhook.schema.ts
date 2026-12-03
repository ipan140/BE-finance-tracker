import { t } from 'elysia';

export const bankNotificationBody = t.Object({
  provider: t.String({ minLength: 1 }),
  message: t.String({ minLength: 1 }),
});

export type BankNotificationInput = typeof bankNotificationBody.static;
