import { BudgetService } from './budget.service';
import type { ListBudgetsInput, UpsertBudgetInput } from './budget.schema';

export class BudgetController {
  constructor(private readonly service = new BudgetService()) {}

  async list(query: ListBudgetsInput) {
    const data = await this.service.listBudgets(query);
    return { success: true, data };
  }

  async upsert(body: UpsertBudgetInput) {
    const data = await this.service.upsertBudget(body);
    return { success: true, data };
  }
}
