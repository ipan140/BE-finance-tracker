import { Elysia } from 'elysia';
import { BudgetController } from './budget.controller';
import { listBudgetsQuery, upsertBudgetBody } from './budget.schema';

const controller = new BudgetController();

export const budgetRoutes = new Elysia({ prefix: '/budgets' })
  .get('/', ({ query }) => controller.list(query), {
    query: listBudgetsQuery,
  })
  .post('/', ({ body }) => controller.upsert(body), {
    body: upsertBudgetBody,
  });
