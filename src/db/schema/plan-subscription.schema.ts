import { pgTable, uuid, date, decimal, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { plans } from './plan.schema';
import { timestamp } from './timestamp';
import { subscriptionStatusEnum } from './type-enums.schema';

export const planSubscriptions = pgTable(
  'plan_subscriptions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    subscriberId: uuid('subscriber_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    status: subscriptionStatusEnum('status').notNull().default('active'),
    startDate: date('start_date').notNull(),
    endDate: date('end_date'),
    pricePaid: decimal('price_paid', { precision: 10, scale: 2 }).notNull(),
    autoRenew: boolean('auto_renew').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    uniqueIndex('plan_subscriptions_unique_idx').on(table.subscriberId, table.planId),
    index('plan_subscriptions_subscriber_id_idx').on(table.subscriberId),
    index('plan_subscriptions_plan_id_idx').on(table.planId),
    index('plan_subscriptions_status_idx').on(table.status),
  ],
);

export type PlanSubscription = typeof planSubscriptions.$inferSelect;
export type NewPlanSubscription = typeof planSubscriptions.$inferInsert;
