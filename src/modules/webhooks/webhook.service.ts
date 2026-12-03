import { TransactionService } from '../transactions';
import { WebhookRepository } from './webhook.repository';
import type { BankNotificationInput } from './webhook.schema';

export class WebhookService {
  constructor(
    private readonly repo = new WebhookRepository(),
    private readonly transactionService = new TransactionService()
  ) {}

  async handleBankNotification(input: BankNotificationInput) {
    const parsed = this.parseNotificationText(input.message);

    if (!parsed) {
      await this.repo.createLog({
        provider: input.provider,
        rawPayload: input.message,
        parsedOk: false,
        error: 'Failed to extract amount from notification text',
      });
      return { processed: false, reason: 'Unrecognized notification format' };
    }

    const transaction = await this.transactionService.createTransaction({
      type: parsed.type,
      amount: parsed.amount,
      category: 'Bank Mutation',
      merchant: parsed.merchant,
      description: input.message,
      source: `WEBHOOK:${input.provider.toUpperCase()}`,
    });

    await this.repo.createLog({
      provider: input.provider,
      rawPayload: input.message,
      parsedOk: true,
    });

    return { processed: true, transaction };
  }

  private parseNotificationText(text: string): {
    type: 'INCOME' | 'EXPENSE';
    amount: number;
    merchant?: string;
  } | null {
    const amountMatch = text.match(/(?:Rp\.?\s*|IDR\s*)([\d.,]+)/i);
    if (!amountMatch?.[1]) return null;

    const normalized = amountMatch[1].replace(/\./g, '').replace(',', '.');
    const amount = Number(normalized);
    if (!Number.isFinite(amount) || amount <= 0) return null;

    const isIncome = /masuk|kredit|credit|transfer masuk/i.test(text);
    const merchantMatch = text.match(/(?:di|ke|dari|merchant)\s+([A-Za-z0-9\s.-]+)/i);

    return {
      type: isIncome ? 'INCOME' : 'EXPENSE',
      amount,
      merchant: merchantMatch?.[1]?.trim(),
    };
  }
}
