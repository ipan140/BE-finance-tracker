import { swagger } from '@elysiajs/swagger';
import { Elysia } from 'elysia';
import { fetchPricesJob } from './jobs/fetch-prices.job';
import { portfolioRoutes } from './modules/portfolio';
import { transactionRoutes } from './modules/transactions';
import { webhookRoutes } from './modules/webhooks';

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(
    swagger({
      documentation: {
        info: {
          title: 'Finance Tracker API',
          version: '1.0.0',
          description: 'Modular Monolith API for personal finance & portfolio tracking',
        },
      },
    })
  )
  .get('/health', () => ({ status: 'ok', timestamp: new Date().toISOString() }))
  .use(fetchPricesJob)
  .group('/api/v1', (api) =>
    api.use(transactionRoutes).use(portfolioRoutes).use(webhookRoutes)
  )
  .listen(port);

console.log(`Finance Tracker running at http://${app.server?.hostname}:${app.server?.port}`);
