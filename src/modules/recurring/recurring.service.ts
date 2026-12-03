import { TransactionService } from '../transactions';
import { RecurringRepository } from './recurring.repository';
import type { CreateRecurringInput } from './recurring.schema';

export class RecurringService {
  constructor(
    private readonly repo = new RecurringRepository(),
    private readonly transactionService = new TransactionService()
  ) {}

  async listRules() {
    return this.repo.findAll();
  }

  async createRule(input: CreateRecurringInput) {
    return this.repo.create(input);
  }

  async processDueToday() {
    const today = new Date();
    const day = Math.min(today.getUTCDate(), 28);
    const dueRules = await this.repo.findDueForDay(day);

    let processed = 0;
    for (const rule of dueRules) {
      await this.transactionService.createTransaction({
        type: rule.type,
        amount: Number(rule.amount),
        category: rule.category,
        description: rule.description ?? `Recurring: ${rule.category}`,
        source: 'RECURRING_CRON',
      });
      await this.repo.markRun(rule.id);
      processed++;
    }

    return { processed };
  }
}
