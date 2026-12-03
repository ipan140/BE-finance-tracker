import { Elysia } from 'elysia';
import { SavingsGoalController } from './savings-goal.controller';
import { createSavingsGoalBody, depositSavingsGoalBody } from './savings-goal.schema';

const controller = new SavingsGoalController();

export const savingsGoalRoutes = new Elysia({ prefix: '/savings-goals' })
  .get('/', () => controller.list())
  .post('/', ({ body }) => controller.create(body), {
    body: createSavingsGoalBody,
  })
  .post('/:id/deposit', ({ params, body }) => controller.deposit(params.id, body), {
    body: depositSavingsGoalBody,
  });
