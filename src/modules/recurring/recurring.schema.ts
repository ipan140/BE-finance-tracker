import { t } from 'elysia';

export const createRecurringBody = t.Object({
  type: t.Union([t.Literal('INCOME'), t.Literal('EXPENSE')]),
  amount: t.Number({ minimum: 0.01 }),
  category: t.String({ minLength: 1 }),
  description: t.Optional(t.String()),
  dayOfMonth: t.Integer({ minimum: 1, maximum: 28 }),
});

export type CreateRecurringInput = typeof createRecurringBody.static;
