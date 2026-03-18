import { pgTable, uuid, varchar, decimal, timestamp, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { plans } from './plan.schema';
import { timestamp as timestampMixin } from './timestamp';
import { purchaseStatusEnum } from './type-enums.schema';

export const planPurchases = pgTable(
  'plan_purchases',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    purchaserId: uuid('purchaser_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    pricePaid: decimal('price_paid', { precision: 10, scale: 2 }).notNull(), // Puede ser 0.00 para gratis
    currency: varchar('currency', { length: 3 }).notNull().default('USD'),
    status: purchaseStatusEnum('status').notNull().default('pending'),
    paymentReceiptId: uuid('payment_receipt_id'), // Referencia al comprobante (nullable para gratis)
    purchasedAt: timestamp('purchased_at').notNull().defaultNow(),
    verifiedAt: timestamp('verified_at'), // Cuándo se verificó el pago
    verifiedBy: uuid('verified_by'), // Admin que verificó (referencia a users.id)
    ...timestampMixin,
  },
  (table) => [
    uniqueIndex('plan_purchases_unique_idx').on(table.purchaserId, table.planId), // Uno por plan
    index('plan_purchases_purchaser_id_idx').on(table.purchaserId),
    index('plan_purchases_plan_id_idx').on(table.planId),
    index('plan_purchases_status_idx').on(table.status),
    index('plan_purchases_purchased_at_idx').on(table.purchasedAt),
  ],
);

export type PlanPurchase = typeof planPurchases.$inferSelect;
export type NewPlanPurchase = typeof planPurchases.$inferInsert;
