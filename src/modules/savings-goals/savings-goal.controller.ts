import { SavingsGoalService } from './savings-goal.service';
import type { CreateSavingsGoalInput, DepositSavingsGoalInput } from './savings-goal.schema';

export class SavingsGoalController {
  constructor(private readonly service = new SavingsGoalService()) {}

  async list() {
    const data = await this.service.listGoals();
    return { success: true, data };
  }

  async create(body: CreateSavingsGoalInput) {
    const data = await this.service.createGoal(body);
    return { success: true, data };
  }

  async deposit(id: string, body: DepositSavingsGoalInput) {
    const data = await this.service.deposit(id, body.amount);
    return { success: true, data };
  }
}
