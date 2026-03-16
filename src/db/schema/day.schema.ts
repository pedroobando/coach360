import { pgTable, uuid, text, integer, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { weeks } from './week.schema';

export const days = pgTable(
  'days',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    weekId: uuid('week_id')
      .notNull()
      .references(() => weeks.id, { onDelete: 'cascade' }),
    day: integer('day').notNull(),
    isRestDay: boolean('is_rest_day').notNull().default(false),
    notes: text('notes'),
  },
  (table) => [
    index('days_week_id_idx').on(table.weekId),
    index('days_day_idx').on(table.day),
    index('days_is_rest_day_idx').on(table.isRestDay),
    uniqueIndex('days_week_day_unique_idx').on(table.weekId, table.day),
  ],
);

export type Day = typeof days.$inferSelect;
export type NewDay = typeof days.$inferInsert;
