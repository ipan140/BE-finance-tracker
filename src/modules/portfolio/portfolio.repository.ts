import { prisma } from '../../shared/database';
import type { UpsertAssetInput } from './portfolio.schema';

export class PortfolioRepository {
  async findAll() {
    return prisma.portfolioAsset.findMany({
      orderBy: { type: 'asc' },
    });
  }

  async upsert(data: UpsertAssetInput) {
    return prisma.portfolioAsset.upsert({
      where: { symbol: data.symbol },
      update: {
        name: data.name,
        type: data.type,
        quantity: data.quantity,
        avgBuyPrice: data.avgBuyPrice,
        currentPrice: data.currentPrice,
        lastSyncedAt: new Date(),
      },
      create: {
        symbol: data.symbol,
        name: data.name,
        type: data.type,
        quantity: data.quantity,
        avgBuyPrice: data.avgBuyPrice,
        currentPrice: data.currentPrice,
        lastSyncedAt: new Date(),
      },
    });
  }

  async updatePrice(symbol: string, currentPrice: number) {
    return prisma.portfolioAsset.update({
      where: { symbol },
      data: {
        currentPrice,
        lastSyncedAt: new Date(),
      },
    });
  }
}
