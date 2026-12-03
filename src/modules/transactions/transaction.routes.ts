import { Elysia } from 'elysia';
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
  });
