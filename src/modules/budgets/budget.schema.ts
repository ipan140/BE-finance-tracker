import { t } from 'elysia';

export const upsertBudgetBody = t.Object({
  category: t.String({ minLength: 1 }),
  month: t.Integer({ minimum: 1, maximum: 12 }),
  year: t.Integer({ minimum: 2000, maximum: 2100 }),
  limit: t.Number({ minimum: 0.01 }),
});

export const listBudgetsQuery = t.Object({
  month: t.Optional(t.Numeric({ minimum: 1, maximum: 12 })),
  year: t.Optional(t.Numeric({ minimum: 2000, maximum: 2100 })),
});

export type UpsertBudgetInput = typeof upsertBudgetBody.static;
export type ListBudgetsInput = typeof listBudgetsQuery.static;
