import { pgTable, uuid, varchar, text, integer, decimal, boolean, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { timestamp } from './timestamp';

export const nutritionActivities = pgTable(
  'nutrition_activities',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    defaultCalories: integer('default_calories'),
    defaultProteins: decimal('default_proteins', { precision: 5, scale: 2 }),
    defaultCarbs: decimal('default_carbs', { precision: 5, scale: 2 }),
    defaultFats: decimal('default_fats', { precision: 5, scale: 2 }),
    isActive: boolean('is_active').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    index('nutrition_activities_person_id_idx').on(table.personId),
    index('nutrition_activities_is_active_idx').on(table.isActive),
  ],
);

export type NutritionActivity = typeof nutritionActivities.$inferSelect;
export type NewNutritionActivity = typeof nutritionActivities.$inferInsert;
