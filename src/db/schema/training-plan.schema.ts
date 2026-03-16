import { pgTable, uuid, varchar, text, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { plans } from './plan.schema';

export const trainingPlans = pgTable(
  'training_plans',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    difficultyLevel: varchar('difficulty_level', { length: 50 }),
    equipmentNeeded: text('equipment_needed').array(),
    isActive: boolean('is_active').notNull().default(true),
  },
  (table) => [
    uniqueIndex('training_plans_plan_id_unique_idx').on(table.planId),
    index('training_plans_is_active_idx').on(table.isActive),
  ],
);

export type TrainingPlan = typeof trainingPlans.$inferSelect;
export type NewTrainingPlan = typeof trainingPlans.$inferInsert;
