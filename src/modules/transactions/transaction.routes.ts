import { Elysia, t } from 'elysia';
import { prisma } from '../../shared/database';
import { TransactionController } from './transaction.controller';
import { createTransactionBody, listTransactionsQuery } from './transaction.schema';

const controller = new TransactionController();

export const transactionRoutes = new Elysia({ prefix: '/transactions' })
  .get('/balance', () => controller.balance())
  .get('/export', ({ query }) => controller.exportCsv(query), {
    query: listTransactionsQuery,
  })
  .get('/', ({ query }) => controller.list(query), {
    query: listTransactionsQuery,
  })
  .post('/', ({ body }) => controller.create(body), {
    body: createTransactionBody,
  })
  .patch(
    '/:id',
    async ({ params, body }) => {
      const data = await prisma.transaction.update({
        where: { id: params.id },
        data: {
          ...(body.type !== undefined ? { type: body.type } : {}),
          ...(body.amount !== undefined ? { amount: body.amount } : {}),
          ...(body.category !== undefined ? { category: body.category } : {}),
          ...(body.description !== undefined ? { description: body.description } : {}),
          ...(body.merchant !== undefined ? { merchant: body.merchant } : {}),
        },
      });
      return { success: true, data };
    },
    { body: t.Partial(createTransactionBody) }
  )
  .delete('/:id', async ({ params }) => {
    await prisma.transaction.delete({ where: { id: params.id } });
    return { success: true };
  });
