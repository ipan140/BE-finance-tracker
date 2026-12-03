import { prisma } from '../../shared/database';

export class WebhookRepository {
  async createLog(data: {
    provider: string;
    rawPayload: string;
    parsedOk: boolean;
    error?: string;
  }) {
    return prisma.webhookLog.create({ data });
  }
}
