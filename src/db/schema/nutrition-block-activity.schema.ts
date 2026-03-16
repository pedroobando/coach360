import { pgTable, uuid, text, integer, decimal, index } from 'drizzle-orm/pg-core';
import { blocks } from './block.schema';
import { nutritionActivities } from './nutrition-activity.schema';
import { timestamp } from './timestamp';
import { nutritionUnitEnum } from './type-enums.schema';

export const nutritionBlockActivities = pgTable(
  'nutrition_block_activities',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    blockId: uuid('block_id')
      .notNull()
      .references(() => blocks.id, { onDelete: 'cascade' }),
    nutritionActivityId: uuid('nutrition_activity_id')
      .notNull()
      .references(() => nutritionActivities.id, { onDelete: 'cascade' }),
    description: text('description'),
    order: integer('order').notNull(),
    unit: nutritionUnitEnum('unit').notNull(),
    quantity: decimal('quantity', { precision: 10, scale: 2 }).notNull(),
    calories: integer('calories').notNull(),
    proteins: decimal('proteins', { precision: 5, scale: 2 }).notNull(),
    carbs: decimal('carbs', { precision: 5, scale: 2 }).notNull(),
    fats: decimal('fats', { precision: 5, scale: 2 }).notNull(),
    ...timestamp,
  },
  (table) => [
    index('nutrition_block_activities_block_id_idx').on(table.blockId),
    index('nutrition_block_activities_nutrition_activity_id_idx').on(table.nutritionActivityId),
    index('nutrition_block_activities_order_idx').on(table.blockId, table.order),
  ],
);

export type NutritionBlockActivity = typeof nutritionBlockActivities.$inferSelect;
export type NewNutritionBlockActivity = typeof nutritionBlockActivities.$inferInsert;
