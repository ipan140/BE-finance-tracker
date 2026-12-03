import { WebhookService } from './webhook.service';
import type { BankNotificationInput } from './webhook.schema';

export class WebhookController {
  constructor(private readonly service = new WebhookService()) {}

  async receiveBankNotification(body: BankNotificationInput) {
    const result = await this.service.handleBankNotification(body);
    return { success: true, data: result };
  }
}
