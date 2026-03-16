import { pgTable, uuid, integer, boolean, index, uniqueIndex, check } from 'drizzle-orm/pg-core';
import { plans } from './plan.schema';
import { sql } from 'drizzle-orm';

export const nutritionPlans = pgTable(
  'nutrition_plans',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    targetCalories: integer('target_calories').notNull(),
    proteinPercentage: integer('protein_percentage').notNull(),
    carbsPercentage: integer('carbs_percentage').notNull(),
    fatsPercentage: integer('fats_percentage').notNull(),
    isActive: boolean('is_active').notNull().default(true),
  },
  (table) => [
    uniqueIndex('nutrition_plans_plan_id_unique_idx').on(table.planId),
    index('nutrition_plans_is_active_idx').on(table.isActive),
    check(
      'nutrition_plans_percentage_check',
      sql`${table.proteinPercentage} + ${table.carbsPercentage} + ${table.fatsPercentage} = 100`,
    ),
  ],
);

export type NutritionPlan = typeof nutritionPlans.$inferSelect;
export type NewNutritionPlan = typeof nutritionPlans.$inferInsert;
