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
}
