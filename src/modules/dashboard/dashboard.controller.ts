import { DashboardService } from './dashboard.service';
import type { DashboardQueryInput } from './dashboard.schema';

export class DashboardController {
  constructor(private readonly service = new DashboardService()) {}

  async summary(query: DashboardQueryInput) {
    const data = await this.service.getSummary(query);
    return { success: true, data };
  }
}
