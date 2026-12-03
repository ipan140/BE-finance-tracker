import { prisma } from '../../shared/database';
import type { UpsertBudgetInput } from './budget.schema';

export class BudgetRepository {
  async upsert(data: UpsertBudgetInput) {
    return prisma.budget.upsert({
      where: {
        category_month_year: {
          category: data.category,
          month: data.month,
          year: data.year,
        },
      },
      update: { limit: data.limit },
      create: data,
    });
  }

  async findByPeriod(month: number, year: number) {
    const startDate = new Date(Date.UTC(year, month - 1, 1));
    const endDate = new Date(Date.UTC(year, month, 1));

    const [budgets, expenses] = await Promise.all([
      prisma.budget.findMany({
        where: { month, year },
        orderBy: { category: 'asc' },
      }),
      prisma.transaction.groupBy({
        by: ['category'],
        where: {
          type: 'EXPENSE',
          occurredAt: { gte: startDate, lt: endDate },
        },
        _sum: { amount: true },
      }),
    ]);

    const spentMap = new Map<string, number>();
    for (const row of expenses) {
      spentMap.set(row.category, Number(row._sum.amount ?? 0));
    }

    return budgets.map((b) => {
      const limit = Number(b.limit);
      const spent = spentMap.get(b.category) ?? 0;
      return {
        ...b,
        limit,
        spent,
        remaining: limit - spent,
        usagePercent: limit > 0 ? Math.round((spent / limit) * 10000) / 100 : 0,
      };
    });
  }
}
