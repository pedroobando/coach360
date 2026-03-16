import { pgTable, uuid, varchar, text, integer, boolean, decimal, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { timestamp } from './timestamp';
import {
  planTypeEnum,
  planCategoryEnum,
  planStatusEnum,
} from './type-enums.schema';

export const plans = pgTable(
  'plans',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    creatorId: uuid('creator_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    planType: planTypeEnum('plan_type').notNull(),
    planCategory: planCategoryEnum('plan_category').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    discipline: varchar('discipline', { length: 100 }),
    durationWeeks: integer('duration_weeks').notNull(),
    status: planStatusEnum('status').notNull().default('draft'),
    isFree: boolean('is_free').notNull().default(false),
    price: decimal('price', { precision: 10, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).notNull().default('USD'),
    specificPlanId: uuid('specific_plan_id'),
    ...timestamp,
  },
  (table) => [
    index('plans_creator_id_idx').on(table.creatorId),
    index('plans_plan_type_idx').on(table.planType),
    index('plans_plan_category_idx').on(table.planCategory),
    index('plans_status_idx').on(table.status),
    index('plans_discipline_idx').on(table.discipline),
    index('plans_specific_plan_id_idx').on(table.specificPlanId),
    index('plans_created_at_idx').on(table.createdAt),
    index('plans_creator_status_category_idx').on(table.creatorId, table.status, table.planCategory),
  ],
);

export type Plan = typeof plans.$inferSelect;
export type NewPlan = typeof plans.$inferInsert;
