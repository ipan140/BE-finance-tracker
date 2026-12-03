import { TransactionRepository } from './transaction.repository';
import type { CreateTransactionInput, ListTransactionsInput } from './transaction.schema';

export class TransactionService {
  constructor(private readonly repo = new TransactionRepository()) {}

  async createTransaction(input: CreateTransactionInput) {
    return this.repo.create(input);
  }

  async listTransactions(query: ListTransactionsInput) {
    return this.repo.findMany(query);
  }

  async getBalance() {
    return this.repo.getBalanceSummary();
  }

  async exportCsv(query: ListTransactionsInput) {
    const { items } = await this.repo.findMany({ ...query, page: 1, limit: 10000 });
    const header = 'id,type,amount,category,merchant,description,source,occurredAt';
    const rows = items.map((item) =>
      [
        item.id,
        item.type,
        Number(item.amount),
        `"${item.category.replace(/"/g, '""')}"`,
        `"${(item.merchant ?? '').replace(/"/g, '""')}"`,
        `"${(item.description ?? '').replace(/"/g, '""')}"`,
        item.source,
        item.occurredAt.toISOString(),
      ].join(',')
    );
    return [header, ...rows].join('\n');
  }
}
