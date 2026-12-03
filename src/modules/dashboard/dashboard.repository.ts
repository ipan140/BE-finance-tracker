import { prisma } from '../../shared/database';

export class DashboardRepository {
  async getMonthlyTotals(startDate: Date, endDate: Date) {
    const grouped = await prisma.transaction.groupBy({
      by: ['type'],
      where: {
        occurredAt: {
          gte: startDate,
          lt: endDate,
        },
      },
      _sum: {
        amount: true,
      },
    });

    let income = 0;
    let expense = 0;

    for (const row of grouped) {
      const total = Number(row._sum.amount ?? 0);
      if (row.type === 'INCOME') income = total;
      if (row.type === 'EXPENSE') expense = total;
    }

    return { income, expense, netCashflow: income - expense };
  }

  async getTopExpenseCategories(startDate: Date, endDate: Date, limit = 5) {
    const grouped = await prisma.transaction.groupBy({
      by: ['category'],
      where: {
        type: 'EXPENSE',
        occurredAt: {
          gte: startDate,
          lt: endDate,
        },
      },
      _sum: {
        amount: true,
      },
      orderBy: {
        _sum: {
          amount: 'desc',
        },
      },
      take: limit,
    });

    return grouped.map((row) => ({
      category: row.category,
      total: Number(row._sum.amount ?? 0),
    }));
  }
}
