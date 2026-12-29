import { Elysia, t } from 'elysia';
import { prisma } from '../../shared/database';
import { RecurringController } from './recurring.controller';
import { createRecurringBody } from './recurring.schema';

const controller = new RecurringController();

export const recurringRoutes = new Elysia({ prefix: '/recurring' })
  .get('/', () => controller.list())
  .post('/', ({ body }) => controller.create(body), {
    body: createRecurringBody,
  })
  .patch(
    '/:id',
    async ({ params, body }) => {
      const data = await prisma.recurringTransaction.update({
        where: { id: params.id },
        data: {
          ...(body.type !== undefined ? { type: body.type } : {}),
          ...(body.amount !== undefined ? { amount: body.amount } : {}),
          ...(body.category !== undefined ? { category: body.category } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.dayOfMonth !== undefined ? { dayOfMonth: body.dayOfMonth } : {}),
        },
      });
      return { success: true, data };
    },
    { body: t.Partial(createRecurringBody) }
  )
  .delete('/:id', async ({ params }) => {
    await prisma.recurringTransaction.delete({ where: { id: params.id } });
    return { success: true };
  });
