import { Elysia, t } from 'elysia';
import { prisma } from '../../shared/database';
import { BudgetController } from './budget.controller';
import { listBudgetsQuery, upsertBudgetBody } from './budget.schema';

const controller = new BudgetController();

export const budgetRoutes = new Elysia({ prefix: '/budgets' })
  .get('/', ({ query }) => controller.list(query), {
    query: listBudgetsQuery,
  })
  .post('/', ({ body }) => controller.upsert(body), {
    body: upsertBudgetBody,
  })
  .patch(
    '/:id',
    async ({ params, body }) => {
      const data = await prisma.budget.update({
        where: { id: params.id },
        data: {
          ...(body.category !== undefined ? { category: body.category } : {}),
          ...(body.month !== undefined ? { month: body.month } : {}),
          ...(body.year !== undefined ? { year: body.year } : {}),
          ...(body.limit !== undefined ? { limit: body.limit } : {}),
        },
      });
      return { success: true, data };
    },
    { body: t.Partial(upsertBudgetBody) }
  )
  .delete('/:id', async ({ params }) => {
    await prisma.budget.delete({ where: { id: params.id } });
    return { success: true };
  });
