import { pgTable, uuid, text, integer, decimal, index } from 'drizzle-orm/pg-core';
import { blocks } from './block.schema';
import { trainingActivities } from './training-activity.schema';
import { timestamp } from './timestamp';
import { trainingUnitEnum } from './type-enums.schema';

export const trainingBlockActivities = pgTable(
  'training_block_activities',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    blockId: uuid('block_id')
      .notNull()
      .references(() => blocks.id, { onDelete: 'cascade' }),
    trainingActivityId: uuid('training_activity_id')
      .notNull()
      .references(() => trainingActivities.id, { onDelete: 'cascade' }),
    description: text('description'),
    order: integer('order').notNull(),
    unit: trainingUnitEnum('unit').notNull(),
    quantity: decimal('quantity', { precision: 10, scale: 2 }).notNull(),
    loops: integer('loops').notNull().default(1),
    ...timestamp,
  },
  (table) => [
    index('training_block_activities_block_id_idx').on(table.blockId),
    index('training_block_activities_training_activity_id_idx').on(table.trainingActivityId),
    index('training_block_activities_order_idx').on(table.blockId, table.order),
  ],
);

export type TrainingBlockActivity = typeof trainingBlockActivities.$inferSelect;
export type NewTrainingBlockActivity = typeof trainingBlockActivities.$inferInsert;
