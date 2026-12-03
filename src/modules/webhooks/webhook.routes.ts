import { Elysia } from 'elysia';
import { WebhookController } from './webhook.controller';
import { bankNotificationBody } from './webhook.schema';

const controller = new WebhookController();

export const webhookRoutes = new Elysia({ prefix: '/webhooks' }).post(
  '/bank-mutation',
  ({ body }) => controller.receiveBankNotification(body),
  { body: bankNotificationBody }
);
