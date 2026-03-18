---
title: PlanExecution - Campos de Base de Datos
description: Entidad de seguimiento de ejecución de un plan comprado
tags: [coach360, database, schema, marketplace, execution]
date: 2026-03-18
---

# Campos de Base de Datos - PlanExecution

## Tabla: `plan_executions`

Registra el seguimiento de la ejecución de un plan comprado. Cada compra tiene una ejecución asociada.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **purchaseId** | UUID | NO | - | FK a `plan_purchases.id` - Compra asociada |
| **status** | executionStatus | NO | 'not_started' | Estado de la ejecución |
| **startDate** | DATE | SÍ | NULL | Fecha de inicio de ejecución |
| **targetEndDate** | DATE | SÍ | NULL | Fecha objetivo de finalización |
| **completedAt** | TIMESTAMP | SÍ | NULL | Cuándo completó el plan |
| **abandonedAt** | TIMESTAMP | SÍ | NULL | Cuándo abandonó el plan |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Enum: executionStatus

```typescript
export const executionStatusEnum = pgEnum('execution_status', [
  'not_started',  // No iniciada
  'in_progress',  // En progreso
  'completed',    // Completada
  'abandoned',    // Abandonada
]);
```

### Estados

| status | Descripción |
|--------|-------------|
| `not_started` | Compra realizada pero no ha iniciado el plan |
| `in_progress` | Ejecutando activamente el plan |
| `completed` | Finalizó todos los días/actividades del plan |
| `abandoned` | Abandonó el plan antes de completarlo |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **plan_executions_pkey** | PRIMARY KEY | id | Identificador único |
| **plan_executions_purchase_id_idx** | INDEX | purchaseId | Búsquedas por compra |
| **plan_executions_status_idx** | INDEX | status | Filtro por estado |
| **plan_executions_start_date_idx** | INDEX | startDate | Ordenamiento por fecha |

---

## Relaciones

### Relaciones N:1
- `planExecutions` → `planPurchases` (cada ejecución pertenece a una compra)

### Relaciones 1:1
- `planExecutions` ←→ `planPurchases` (una compra = una ejecución)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                       PLAN_PURCHASES                             │
│   id (PK), purchaserId, planId, status, ...                     │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:1
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       PLAN_EXECUTIONS                            │
│   id (PK), purchaseId (FK, UNIQUE), status                      │
│   startDate, targetEndDate, completedAt, abandonedAt            │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Crear Ejecución al Verificar Compra
```typescript
// Al verificar una compra
await db.insert(planExecutions).values({
  purchaseId: purchase.id,
  status: 'not_started',
  startDate: new Date(),
  targetEndDate: addWeeks(new Date(), plan.durationWeeks)
});
```

### Iniciar Ejecución
```typescript
await db.update(planExecutions)
  .set({ 
    status: 'in_progress',
    startDate: new Date()
  })
  .where(eq(planExecutions.id, executionId));
```

### Completar Plan
```typescript
await db.update(planExecutions)
  .set({ 
    status: 'completed',
    completedAt: new Date()
  })
  .where(eq(planExecutions.id, executionId));
```

### Abandonar Plan
```typescript
await db.update(planExecutions)
  .set({ 
    status: 'abandoned',
    abandonedAt: new Date()
  })
  .where(eq(planExecutions.id, executionId));
```

### Obtener Planes en Progreso
```typescript
const inProgressPlans = await db.query.planExecutions.findMany({
  where: eq(planExecutions.status, 'in_progress'),
  with: {
    purchase: {
      with: {
        plan: true,
        purchaser: true
      }
    }
  }
});
```

### Obtener Ejecución con Detalles Completos
```typescript
const execution = await db.query.planExecutions.findFirst({
  where: eq(planExecutions.id, executionId),
  with: {
    purchase: {
      with: {
        plan: {
          with: {
            weeks: {
              with: {
                days: {
                  with: {
                    blocks: true
                  }
                }
              }
            }
          }
        },
        purchaser: true
      }
    }
  }
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "plan_executions" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "purchase_id" uuid NOT NULL,
    "status" execution_status DEFAULT 'not_started' NOT NULL,
    "start_date" date,
    "target_end_date" date,
    "completed_at" timestamp,
    "abandoned_at" timestamp,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "plan_executions_purchase_id_fkey" 
        FOREIGN KEY ("purchase_id") REFERENCES "plan_purchases"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "plan_executions_purchase_id_idx" ON "plan_executions"("purchase_id");
CREATE INDEX "plan_executions_status_idx" ON "plan_executions"("status");
CREATE INDEX "plan_executions_start_date_idx" ON "plan_executions"("start_date");
```

---

## Cálculo de targetEndDate

```typescript
const targetEndDate = addWeeks(startDate, plan.durationWeeks);

// Ejemplo: Plan de 8 semanas, inicia 2024-01-15
// targetEndDate = 2024-03-11
```

---

## 🔗 Navegación

**Anterior:** [[PlanPurchase-DB-Fields]] - Compra de plan  
**Siguiente:** [[PaymentReceipt-DB-Fields]] - Comprobante de pago  
**Relacionados:** 
- [[PlanPurchase-DB-Fields]] - Compra asociada
- [[Plan-DB-Fields]] - Plan que se ejecuta
- [[Review-DB-Fields]] - Calificación al finalizar

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
