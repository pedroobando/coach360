import { pgTable, uuid, text, integer, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { plans } from './plan.schema';
import { timestamp } from './timestamp';

export const weeks = pgTable(
  'weeks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    weekNumber: integer('week_number').notNull(),
    description: text('description'),
    ...timestamp,
  },
  (table) => [
    index('weeks_plan_id_idx').on(table.planId),
    index('weeks_week_number_idx').on(table.weekNumber),
    uniqueIndex('weeks_plan_week_number_unique_idx').on(table.planId, table.weekNumber),
  ],
);

export type Week = typeof weeks.$inferSelect;
export type NewWeek = typeof weeks.$inferInsert;
