import { t } from 'elysia';

export const upsertAssetBody = t.Object({
  symbol: t.String({ minLength: 1 }),
  name: t.String({ minLength: 1 }),
  type: t.Union([t.Literal('GOLD'), t.Literal('STOCK'), t.Literal('MUTUAL_FUND')]),
  quantity: t.Number({ minimum: 0 }),
  avgBuyPrice: t.Number({ minimum: 0 }),
  currentPrice: t.Number({ minimum: 0 }),
});

export type UpsertAssetInput = typeof upsertAssetBody.static;
