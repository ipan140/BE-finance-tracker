import { cron } from '@elysiajs/cron';
import { RecurringService } from '../modules/recurring';

const recurringService = new RecurringService();

export const processRecurringJob = cron({
  name: 'process-recurring-transactions',
  pattern: '5 0 * * *', // Daily at 00:05
  async run() {
    const result = await recurringService.processDueToday();
    console.log(`[cron] Processed ${result.processed} recurring transactions`);
  },
});
