import { prisma } from '../../shared/database';
import type { CreateTransactionInput, ListTransactionsInput } from './transaction.schema';

export class TransactionRepository {
  async create(data: CreateTransactionInput) {
    return prisma.transaction.create({
      data: {
        type: data.type,
        amount: data.amount,
        category: data.category,
        merchant: data.merchant,
        description: data.description,
        source: data.source ?? 'MANUAL',
        occurredAt: data.occurredAt ? new Date(data.occurredAt) : new Date(),
      },
    });
  }

  async findMany(query: ListTransactionsInput) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const skip = (page - 1) * limit;

    const where = {
      ...(query.type ? { type: query.type } : {}),
      ...(query.category ? { category: query.category } : {}),
      ...(query.search
        ? {
            OR: [
              { merchant: { contains: query.search, mode: 'insensitive' as const } },
              { description: { contains: query.search, mode: 'insensitive' as const } },
              { category: { contains: query.search, mode: 'insensitive' as const } },
            ],
          }
        : {}),
      ...(query.startDate || query.endDate
        ? {
            occurredAt: {
              ...(query.startDate ? { gte: new Date(query.startDate) } : {}),
              ...(query.endDate ? { lte: new Date(query.endDate) } : {}),
            },
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        orderBy: { occurredAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.transaction.count({ where }),
    ]);

    return {
      items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getBalanceSummary() {
    const grouped = await prisma.transaction.groupBy({
      by: ['type'],
      _sum: { amount: true },
    });

    let totalIncome = 0;
    let totalExpense = 0;

    for (const row of grouped) {
      const amount = Number(row._sum.amount ?? 0);
      if (row.type === 'INCOME') totalIncome = amount;
      if (row.type === 'EXPENSE') totalExpense = amount;
    }

    return {
      totalIncome,
      totalExpense,
      currentBalance: totalIncome - totalExpense,
    };
  }
}
