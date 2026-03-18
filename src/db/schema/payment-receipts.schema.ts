import { pgTable, uuid, varchar, decimal, date, text, timestamp, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { plans } from './plan.schema';
import { timestamp as timestampMixin } from './timestamp';
import { receiptStatusEnum } from './type-enums.schema';

export const paymentReceipts = pgTable(
  'payment_receipts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id, { onDelete: 'cascade' }),
    amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).notNull().default('USD'),
    receiptImageUrl: varchar('receipt_image_url', { length: 500 }).notNull(), // URL en MinIO
    referenceNumber: varchar('reference_number', { length: 100 }), // Número de referencia del depósito/transferencia
    bankName: varchar('bank_name', { length: 100 }), // Banco desde donde realizó el depósito
    depositDate: date('deposit_date'), // Fecha del depósito
    notes: text('notes'), // Notas del atleta
    status: receiptStatusEnum('status').notNull().default('pending'),
    reviewedBy: uuid('reviewed_by'), // Admin que revisó
    reviewNotes: text('review_notes'), // Motivo si es rechazado
    reviewedAt: timestamp('reviewed_at'),
    ...timestampMixin,
  },
  (table) => [
    index('payment_receipts_user_id_idx').on(table.userId),
    index('payment_receipts_plan_id_idx').on(table.planId),
    index('payment_receipts_status_idx').on(table.status),
    index('payment_receipts_reference_number_idx').on(table.referenceNumber),
    index('payment_receipts_created_at_idx').on(table.createdAt),
  ],
);

export type PaymentReceipt = typeof paymentReceipts.$inferSelect;
export type NewPaymentReceipt = typeof paymentReceipts.$inferInsert;
