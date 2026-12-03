import { t } from 'elysia';

export const createTransactionBody = t.Object({
  type: t.Union([t.Literal('INCOME'), t.Literal('EXPENSE')]),
  amount: t.Number({ minimum: 0.01 }),
  category: t.String({ minLength: 1 }),
  merchant: t.Optional(t.String()),
  description: t.Optional(t.String()),
  source: t.Optional(t.String()),
  occurredAt: t.Optional(t.String({ format: 'date-time' })),
});

export const listTransactionsQuery = t.Object({
  type: t.Optional(t.Union([t.Literal('INCOME'), t.Literal('EXPENSE')])),
  category: t.Optional(t.String()),
  search: t.Optional(t.String()),
  startDate: t.Optional(t.String({ format: 'date-time' })),
  endDate: t.Optional(t.String({ format: 'date-time' })),
  page: t.Optional(t.Numeric({ minimum: 1, default: 1 })),
  limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100, default: 20 })),
});

export type CreateTransactionInput = typeof createTransactionBody.static;
export type ListTransactionsInput = typeof listTransactionsQuery.static;
