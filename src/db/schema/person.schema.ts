import { pgTable, uuid, varchar, text, date, integer, decimal, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { users } from './auth.schema';
import { timestamp } from './timestamp';

export const persons = pgTable(
  'persons',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    fullName: varchar('full_name', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 20 }).notNull(),
    dateOfBirth: date('date_of_birth').notNull(),
    bio: text('bio'),
    avatarUrl: varchar('avatar_url', { length: 500 }),
    city: varchar('city', { length: 100 }),
    country: varchar('country', { length: 100 }),
    totalPlansCreated: integer('total_plans_created').notNull().default(0),
    totalPlansSold: integer('total_plans_sold').notNull().default(0),
    averageRating: decimal('average_rating', { precision: 3, scale: 2 }).notNull().default('0'),
    ...timestamp,
  },
  (table) => [
    uniqueIndex('persons_user_id_unique_idx').on(table.userId),
    index('persons_full_name_idx').on(table.fullName),
    index('persons_city_idx').on(table.city),
    index('persons_country_idx').on(table.country),
    index('persons_created_at_idx').on(table.createdAt),
  ],
);

export type Person = typeof persons.$inferSelect;
export type NewPerson = typeof persons.$inferInsert;
