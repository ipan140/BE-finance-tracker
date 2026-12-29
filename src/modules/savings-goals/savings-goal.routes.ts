import { Elysia, t } from 'elysia';
import { prisma } from '../../shared/database';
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
  })
  .patch(
    '/:id',
    async ({ params, body }) => {
      const data = await prisma.savingsGoal.update({
        where: { id: params.id },
        data: {
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.targetAmount !== undefined ? { targetAmount: body.targetAmount } : {}),
          ...(body.currentAmount !== undefined ? { currentAmount: body.currentAmount } : {}),
        },
      });
      return { success: true, data };
    },
    { body: t.Partial(createSavingsGoalBody) }
  )
  .delete('/:id', async ({ params }) => {
    await prisma.savingsGoal.delete({ where: { id: params.id } });
    return { success: true };
  });
