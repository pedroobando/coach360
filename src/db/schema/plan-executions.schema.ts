import { pgTable, uuid, date, timestamp, index } from 'drizzle-orm/pg-core';
import { planPurchases } from './plan-purchases.schema';
import { timestamp as timestampMixin } from './timestamp';
import { executionStatusEnum } from './type-enums.schema';

export const planExecutions = pgTable(
  'plan_executions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    purchaseId: uuid('purchase_id')
      .notNull()
      .references(() => planPurchases.id, { onDelete: 'cascade' }),
    status: executionStatusEnum('status').notNull().default('not_started'),
    startDate: date('start_date'), // Cuándo inició
    targetEndDate: date('target_end_date'), // Calculado: startDate + plan.durationWeeks
    completedAt: timestamp('completed_at'), // Cuándo completó
    abandonedAt: timestamp('abandoned_at'), // Cuándo abandonó
    ...timestampMixin,
  },
  (table) => [
    index('plan_executions_purchase_id_idx').on(table.purchaseId),
    index('plan_executions_status_idx').on(table.status),
    index('plan_executions_start_date_idx').on(table.startDate),
  ],
);

export type PlanExecution = typeof planExecutions.$inferSelect;
export type NewPlanExecution = typeof planExecutions.$inferInsert;
