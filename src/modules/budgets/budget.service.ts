import { BudgetRepository } from './budget.repository';
import type { ListBudgetsInput, UpsertBudgetInput } from './budget.schema';

export class BudgetService {
  constructor(private readonly repo = new BudgetRepository()) {}

  async upsertBudget(input: UpsertBudgetInput) {
    return this.repo.upsert(input);
  }

  async listBudgets(query: ListBudgetsInput) {
    const now = new Date();
    const month = query.month ?? now.getUTCMonth() + 1;
    const year = query.year ?? now.getUTCFullYear();
    return this.repo.findByPeriod(month, year);
  }
}
