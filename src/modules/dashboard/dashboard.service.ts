import { cache } from '../../shared/cache';
import { DashboardRepository } from './dashboard.repository';
import type { DashboardQueryInput } from './dashboard.schema';

export class DashboardService {
  constructor(private readonly repo = new DashboardRepository()) {}

  async getSummary(query: DashboardQueryInput) {
    const now = new Date();
    const year = query.year ?? now.getUTCFullYear();
    const month = query.month ?? now.getUTCMonth() + 1;

    const cacheKey = `dashboard:${year}-${month}`;
    const cached = cache.get<unknown>(cacheKey);
    if (cached) return cached;

    const startDate = new Date(Date.UTC(year, month - 1, 1));
    const endDate = new Date(Date.UTC(year, month, 1));

    const [totals, topCategories] = await Promise.all([
      this.repo.getMonthlyTotals(startDate, endDate),
      this.repo.getTopExpenseCategories(startDate, endDate),
    ]);

    const summary = {
      period: { year, month },
      ...totals,
      topExpenseCategories: topCategories,
    };

    cache.set(cacheKey, summary, 60);
    return summary;
  }
}
