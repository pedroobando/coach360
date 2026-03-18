import { pgTable, uuid, integer, boolean, text, timestamp, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { plans } from './plan.schema';
import { planPurchases } from './plan-purchases.schema';
import { timestamp as timestampMixin } from './timestamp';

export const reviews = pgTable(
  'reviews',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    reviewerId: uuid('reviewer_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    purchaseId: uuid('purchase_id')
      .notNull()
      .references(() => planPurchases.id, { onDelete: 'cascade' }),
    rating: integer('rating').notNull(), // 1-5 estrellas
    comment: text('comment'),
    isVisible: boolean('is_visible').notNull().default(true),
    ...timestampMixin,
  },
  (table) => [
    index('reviews_plan_id_idx').on(table.planId),
    index('reviews_reviewer_id_idx').on(table.reviewerId),
    index('reviews_purchase_id_idx').on(table.purchaseId),
    index('reviews_rating_idx').on(table.rating),
    index('reviews_created_at_idx').on(table.createdAt),
  ],
);

export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
