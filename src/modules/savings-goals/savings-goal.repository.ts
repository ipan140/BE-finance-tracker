import { prisma } from '../../shared/database';
import type { CreateSavingsGoalInput } from './savings-goal.schema';

export class SavingsGoalRepository {
  async findAll() {
    return prisma.savingsGoal.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(data: CreateSavingsGoalInput) {
    return prisma.savingsGoal.create({
      data: {
        name: data.name,
        targetAmount: data.targetAmount,
        currentAmount: data.currentAmount ?? 0,
        deadline: data.deadline ? new Date(data.deadline) : undefined,
      },
    });
  }

  async deposit(id: string, amount: number) {
    return prisma.savingsGoal.update({
      where: { id },
      data: {
        currentAmount: { increment: amount },
      },
    });
  }
}
