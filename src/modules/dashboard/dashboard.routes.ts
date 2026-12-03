import { Elysia } from 'elysia';
import { DashboardController } from './dashboard.controller';
import { dashboardQuery } from './dashboard.schema';

const controller = new DashboardController();

export const dashboardRoutes = new Elysia({ prefix: '/dashboard' }).get(
  '/',
  ({ query }) => controller.summary(query),
  { query: dashboardQuery }
);
