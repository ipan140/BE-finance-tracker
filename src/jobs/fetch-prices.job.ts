import { cron } from '@elysiajs/cron';
import { PortfolioService } from '../modules/portfolio';

const portfolioService = new PortfolioService();

export const fetchPricesJob = cron({
  name: 'fetch-market-prices',
  pattern: '0 0 * * *', // Daily at midnight
  async run() {
    const result = await portfolioService.syncMarketPrices();
    console.log(`[cron] Synced ${result.synced} portfolio assets`);
  },
});
