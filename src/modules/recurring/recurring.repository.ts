import { prisma } from '../../shared/database';
import type { CreateRecurringInput } from './recurring.schema';

export class RecurringRepository {
  async findAll() {
    return prisma.recurringTransaction.findMany({
      orderBy: { dayOfMonth: 'asc' },
    });
  }

  async create(data: CreateRecurringInput) {
    return prisma.recurringTransaction.create({ data });
  }

  async findDueForDay(dayOfMonth: number) {
    return prisma.recurringTransaction.findMany({
      where: { isActive: true, dayOfMonth },
    });
  }

  async markRun(id: string) {
    return prisma.recurringTransaction.update({
      where: { id },
      data: { lastRunAt: new Date() },
    });
  }
}
