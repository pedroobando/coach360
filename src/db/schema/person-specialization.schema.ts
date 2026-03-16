import { pgTable, uuid, varchar, integer, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { timestamp } from './timestamp';
import { expertiseLevelEnum } from './type-enums.schema';

export const personSpecializations = pgTable(
  'person_specializations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    discipline: varchar('discipline', { length: 100 }).notNull(),
    level: expertiseLevelEnum('level').notNull().default('beginner'),
    yearsExperience: integer('years_experience').notNull().default(0),
    ...timestamp,
  },
  (table) => [
    index('person_specializations_person_id_idx').on(table.personId),
    index('person_specializations_discipline_idx').on(table.discipline),
  ],
);

export type PersonSpecialization = typeof personSpecializations.$inferSelect;
export type NewPersonSpecialization = typeof personSpecializations.$inferInsert;
