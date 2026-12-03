import { t } from 'elysia';

export const createSavingsGoalBody = t.Object({
  name: t.String({ minLength: 1 }),
  targetAmount: t.Number({ minimum: 1 }),
  currentAmount: t.Optional(t.Number({ minimum: 0 })),
  deadline: t.Optional(t.String({ format: 'date-time' })),
});

export const depositSavingsGoalBody = t.Object({
  amount: t.Number({ minimum: 0.01 }),
});

export type CreateSavingsGoalInput = typeof createSavingsGoalBody.static;
export type DepositSavingsGoalInput = typeof depositSavingsGoalBody.static;
