import { pgTable, uuid, varchar, date, boolean, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { timestamp } from './timestamp';

export const personCertifications = pgTable(
  'person_certifications',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    issuer: varchar('issuer', { length: 255 }).notNull(),
    dateObtained: date('date_obtained').notNull(),
    expirationDate: date('expiration_date'),
    documentUrl: varchar('document_url', { length: 500 }),
    isVerified: boolean('is_verified').notNull().default(false),
    ...timestamp,
  },
  (table) => [
    index('person_certifications_person_id_idx').on(table.personId),
    index('person_certifications_is_verified_idx').on(table.isVerified),
  ],
);

export type PersonCertification = typeof personCertifications.$inferSelect;
export type NewPersonCertification = typeof personCertifications.$inferInsert;
