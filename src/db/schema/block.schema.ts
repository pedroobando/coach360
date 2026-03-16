import { pgTable, uuid, varchar, integer, index } from 'drizzle-orm/pg-core';
import { days } from './day.schema';
import { timestamp } from './timestamp';
import { blockTypeEnum } from './type-enums.schema';

export const blocks = pgTable(
  'blocks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dayId: uuid('day_id')
      .notNull()
      .references(() => days.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    order: integer('order').notNull(),
    type: blockTypeEnum('type').notNull(),
    ...timestamp,
  },
  (table) => [
    index('blocks_day_id_idx').on(table.dayId),
    index('blocks_order_idx').on(table.dayId, table.order),
    index('blocks_type_idx').on(table.type),
  ],
);

export type Block = typeof blocks.$inferSelect;
export type NewBlock = typeof blocks.$inferInsert;
