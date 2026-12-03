import { TransactionService } from './transaction.service';
import type { CreateTransactionInput, ListTransactionsInput } from './transaction.schema';

export class TransactionController {
  constructor(private readonly service = new TransactionService()) {}

  async create(body: CreateTransactionInput) {
    const data = await this.service.createTransaction(body);
    return { success: true, data };
  }

  async list(query: ListTransactionsInput) {
    const result = await this.service.listTransactions(query);
    return { success: true, ...result };
  }

  async balance() {
    const data = await this.service.getBalance();
    return { success: true, data };
  }

  async exportCsv(query: ListTransactionsInput) {
    const csv = await this.service.exportCsv(query);
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="transactions.csv"',
      },
    });
  }
}
