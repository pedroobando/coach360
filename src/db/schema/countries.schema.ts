import { pgTable, uuid, varchar, boolean, index } from 'drizzle-orm/pg-core';
import { timestamp } from './timestamp';

export const countries = pgTable(
  'countries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    code: varchar('code', { length: 2 }).notNull().unique(), // ISO 3166-1 alpha-2: 'VE', 'CO', 'MX'
    name: varchar('name', { length: 100 }).notNull(),
    currency: varchar('currency', { length: 3 }).notNull(), // 'VES', 'COP', 'MXN'
    currencySymbol: varchar('currency_symbol', { length: 10 }), // 'Bs.', '$', etc.
    phoneCode: varchar('phone_code', { length: 5 }), // '+58', '+57'
    isActive: boolean('is_active').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    index('countries_code_idx').on(table.code),
    index('countries_is_active_idx').on(table.isActive),
  ],
);

export type Country = typeof countries.$inferSelect;
export type NewCountry = typeof countries.$inferInsert;
