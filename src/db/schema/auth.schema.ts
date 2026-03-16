// import { relations } from 'drizzle-orm';
import { pgTable, text, boolean, index, timestamp as pgTimestamp } from 'drizzle-orm/pg-core';
import { timestamp } from './timestamp';

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  image: text('image'),
  ...timestamp,
  role: text('role'),
});

export const sessions = pgTable(
  'sessions',
  {
    id: text('id').primaryKey(),
    expiresAt: pgTimestamp('expires_at').notNull(),
    token: text('token').notNull().unique(),
    ...timestamp,
    ipAddress: text('ip_address'),
    userAgent: text('user_agent'),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [index('sessions_userId_idx').on(table.userId)],
);

export const accounts = pgTable(
  'accounts',
  {
    id: text('id').primaryKey(),
    accountId: text('account_id').notNull(),
    providerId: text('provider_id').notNull(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    accessToken: text('access_token'),
    refreshToken: text('refresh_token'),
    idToken: text('id_token'),
    accessTokenExpiresAt: pgTimestamp('access_token_expires_at'),
    refreshTokenExpiresAt: pgTimestamp('refresh_token_expires_at'),
    scope: text('scope'),
    password: text('password'),
    ...timestamp,
  },
  (table) => [index('accounts_userId_idx').on(table.userId)],
);

export const verifications = pgTable(
  'verifications',
  {
    id: text('id').primaryKey(),
    identifier: text('identifier').notNull(),
    value: text('value').notNull(),
    expiresAt: pgTimestamp('expires_at').notNull(),
    ...timestamp,
  },
  (table) => [index('verifications_identifier_idx').on(table.identifier)],
);
