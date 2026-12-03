import { Elysia } from 'elysia';
import { PortfolioController } from './portfolio.controller';
import { upsertAssetBody } from './portfolio.schema';

const controller = new PortfolioController();

export const portfolioRoutes = new Elysia({ prefix: '/portfolio' })
  .get('/', () => controller.summary())
  .post('/assets', ({ body }) => controller.upsert(body), {
    body: upsertAssetBody,
  });
