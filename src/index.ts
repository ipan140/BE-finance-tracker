import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { Elysia } from 'elysia';
import { fetchPricesJob } from './jobs/fetch-prices.job';
import { authGuard, authRoutes } from './modules/auth';
import { budgetRoutes } from './modules/budgets';
import { dashboardRoutes } from './modules/dashboard';
import { portfolioRoutes } from './modules/portfolio';
import { transactionRoutes } from './modules/transactions';
import { webhookRoutes } from './modules/webhooks';

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(cors())
  .use(
    swagger({
      documentation: {
        info: {
          title: 'Finance Tracker API',
          version: '1.0.0',
          description: 'Modular Monolith API for personal finance & portfolio tracking',
        },
        components: {
          securitySchemes: {
            bearerAuth: {
              type: 'http',
              scheme: 'bearer',
              bearerFormat: 'JWT',
            },
          },
        },
      },
    })
  )
  .get('/health', () => ({ status: 'ok', timestamp: new Date().toISOString() }))
  .use(fetchPricesJob)
  .group('/api/v1', (api) =>
    api
      .use(authRoutes)
      .use(webhookRoutes)
      .guard({}, (protectedApi) =>
        protectedApi
          .use(authGuard)
          .use(dashboardRoutes)
          .use(budgetRoutes)
          .use(transactionRoutes)
          .use(portfolioRoutes)
      )
  )
  .listen(port);

console.log(`Finance Tracker running at http://${app.server?.hostname}:${app.server?.port}`);
