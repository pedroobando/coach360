import { pgTable, uuid, varchar, boolean, index } from 'drizzle-orm/pg-core';
import { timestamp } from './timestamp';
import { countries } from './countries.schema';

export const banks = pgTable(
  'banks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    countryId: uuid('country_id')
      .notNull()
      .references(() => countries.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 100 }).notNull(),
    code: varchar('code', { length: 20 }), // Código del banco si aplica
    swiftCode: varchar('swift_code', { length: 20 }), // Código SWIFT para transferencias internacionales
    isActive: boolean('is_active').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    index('banks_country_id_idx').on(table.countryId),
    index('banks_name_idx').on(table.name),
    index('banks_is_active_idx').on(table.isActive),
  ],
);

export type Bank = typeof banks.$inferSelect;
export type NewBank = typeof banks.$inferInsert;
