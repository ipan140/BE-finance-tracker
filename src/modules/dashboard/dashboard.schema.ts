import { t } from 'elysia';

export const dashboardQuery = t.Object({
  month: t.Optional(t.Numeric({ minimum: 1, maximum: 12 })),
  year: t.Optional(t.Numeric({ minimum: 2000, maximum: 2100 })),
});

export type DashboardQueryInput = typeof dashboardQuery.static;
