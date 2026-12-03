import { cache } from '../../shared/cache';
import { PortfolioRepository } from './portfolio.repository';
import type { UpsertAssetInput } from './portfolio.schema';

const PORTFOLIO_SUMMARY_CACHE_KEY = 'portfolio:summary';

export class PortfolioService {
  constructor(private readonly repo = new PortfolioRepository()) {}

  async getSummary() {
    const cached = cache.get<unknown>(PORTFOLIO_SUMMARY_CACHE_KEY);
    if (cached) return cached;

    const assets = await this.repo.findAll();

    let totalValue = 0;
    let totalCost = 0;

    const items = assets.map((asset) => {
      const qty = Number(asset.quantity);
      const avgBuy = Number(asset.avgBuyPrice);
      const current = Number(asset.currentPrice);
      const marketValue = qty * current;
      const costBasis = qty * avgBuy;

      totalValue += marketValue;
      totalCost += costBasis;

      return {
        ...asset,
        marketValue,
        unrealizedPnL: marketValue - costBasis,
      };
    });

    const summary = {
      totalValue,
      totalCost,
      unrealizedPnL: totalValue - totalCost,
      assets: items,
    };

    cache.set(PORTFOLIO_SUMMARY_CACHE_KEY, summary, 60);
    return summary;
  }

  async upsertAsset(input: UpsertAssetInput) {
    const result = await this.repo.upsert(input);
    cache.delete(PORTFOLIO_SUMMARY_CACHE_KEY);
    return result;
  }

  async syncMarketPrices() {
    const assets = await this.repo.findAll();
    // Placeholder: integrate real market API (gold, IDX stocks, mutual funds) here.
    for (const asset of assets) {
      await this.repo.updatePrice(asset.symbol, Number(asset.currentPrice));
    }
    cache.delete(PORTFOLIO_SUMMARY_CACHE_KEY);
    return { synced: assets.length };
  }
}
