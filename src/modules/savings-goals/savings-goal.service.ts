import { SavingsGoalRepository } from './savings-goal.repository';
import type { CreateSavingsGoalInput } from './savings-goal.schema';

export class SavingsGoalService {
  constructor(private readonly repo = new SavingsGoalRepository()) {}

  async listGoals() {
    const goals = await this.repo.findAll();
    return goals.map((g) => {
      const target = Number(g.targetAmount);
      const current = Number(g.currentAmount);
      const remainingAmount = Math.max(0, target - current);
      const progressPercent = target > 0 ? Math.min(100, Math.round((current / target) * 10000) / 100) : 0;

      return {
        ...g,
        targetAmount: target,
        currentAmount: current,
        remainingAmount,
        progressPercent,
      };
    });
  }

  async createGoal(input: CreateSavingsGoalInput) {
    return this.repo.create(input);
  }

  async deposit(id: string, amount: number) {
    return this.repo.deposit(id, amount);
  }
}
