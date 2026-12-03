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
}
