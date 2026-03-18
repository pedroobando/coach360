import { pgTable, uuid, varchar, text, boolean, index } from 'drizzle-orm/pg-core';
import { timestamp } from './timestamp';
import { banks } from './banks.schema';
import { accountTypeEnum } from './type-enums.schema';

export const bankAccounts = pgTable(
  'bank_accounts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    bankId: uuid('bank_id')
      .notNull()
      .references(() => banks.id, { onDelete: 'cascade' }),
    accountNumber: varchar('account_number', { length: 50 }).notNull(),
    accountType: accountTypeEnum('account_type').notNull(),
    accountHolder: varchar('account_holder', { length: 255 }).notNull(), // Nombre del titular
    holderId: varchar('holder_id', { length: 50 }).notNull(), // Cédula, RIF, DNI
    holderIdType: varchar('holder_id_type', { length: 20 }), // 'V', 'E', 'J', 'RIF', etc.
    email: varchar('email', { length: 100 }), // Email para notificaciones
    phone: varchar('phone', { length: 20 }), // Teléfono de contacto
    instructions: text('instructions'), // Instrucciones adicionales específicas
    isDefault: boolean('is_default').notNull().default(false), // Cuenta por defecto para el país
    isActive: boolean('is_active').notNull().default(true),
    ...timestamp,
  },
  (table) => [
    index('bank_accounts_bank_id_idx').on(table.bankId),
    index('bank_accounts_is_active_idx').on(table.isActive),
    index('bank_accounts_is_default_idx').on(table.isDefault),
  ],
);

export type BankAccount = typeof bankAccounts.$inferSelect;
export type NewBankAccount = typeof bankAccounts.$inferInsert;
