import { PortfolioService } from './portfolio.service';
import type { UpsertAssetInput } from './portfolio.schema';

export class PortfolioController {
  constructor(private readonly service = new PortfolioService()) {}

  async summary() {
    const data = await this.service.getSummary();
    return { success: true, data };
  }

  async upsert(body: UpsertAssetInput) {
    const data = await this.service.upsertAsset(body);
    return { success: true, data };
  }
}
