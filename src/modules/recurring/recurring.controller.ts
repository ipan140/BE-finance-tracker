import { RecurringService } from './recurring.service';
import type { CreateRecurringInput } from './recurring.schema';

export class RecurringController {
  constructor(private readonly service = new RecurringService()) {}

  async list() {
    const data = await this.service.listRules();
    return { success: true, data };
  }

  async create(body: CreateRecurringInput) {
    const data = await this.service.createRule(body);
    return { success: true, data };
  }
}
