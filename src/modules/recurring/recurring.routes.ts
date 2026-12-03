import { Elysia } from 'elysia';
import { RecurringController } from './recurring.controller';
import { createRecurringBody } from './recurring.schema';

const controller = new RecurringController();

export const recurringRoutes = new Elysia({ prefix: '/recurring' })
  .get('/', () => controller.list())
  .post('/', ({ body }) => controller.create(body), {
    body: createRecurringBody,
  });
