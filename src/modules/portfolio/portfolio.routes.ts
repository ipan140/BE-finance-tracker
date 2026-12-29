import { Elysia, t } from 'elysia';
import { prisma } from '../../shared/database';
import { PortfolioController } from './portfolio.controller';
import { upsertAssetBody } from './portfolio.schema';

const controller = new PortfolioController();

export const portfolioRoutes = new Elysia({ prefix: '/portfolio' })
  .get('/', () => controller.summary())
  .post('/assets', ({ body }) => controller.upsert(body), {
    body: upsertAssetBody,
  })
  .patch(
    '/assets/:id',
    async ({ params, body }) => {
      const data = await prisma.portfolioAsset.update({
        where: { id: params.id },
        data: {
          ...(body.symbol !== undefined ? { symbol: body.symbol } : {}),
          ...(body.name !== undefined ? { name: body.name } : {}),
          ...(body.type !== undefined ? { type: body.type } : {}),
          ...(body.quantity !== undefined ? { quantity: body.quantity } : {}),
          ...(body.avgBuyPrice !== undefined ? { avgBuyPrice: body.avgBuyPrice } : {}),
          ...(body.currentPrice !== undefined ? { currentPrice: body.currentPrice } : {}),
        },
      });
      return { success: true, data };
    },
    { body: t.Partial(upsertAssetBody) }
  )
  .delete('/assets/:id', async ({ params }) => {
    await prisma.portfolioAsset.delete({ where: { id: params.id } });
    return { success: true };
  });
