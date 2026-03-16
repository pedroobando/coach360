import { pgTable, uuid, varchar, text, boolean, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { timestamp } from './timestamp';

export const trainingActivities = pgTable(
  'training_activities',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    isActive: boolean('is_active').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    index('training_activities_person_id_idx').on(table.personId),
    index('training_activities_is_active_idx').on(table.isActive),
  ],
);

export type TrainingActivity = typeof trainingActivities.$inferSelect;
export type NewTrainingActivity = typeof trainingActivities.$inferInsert;
