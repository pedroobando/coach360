---
title: PlanPurchase - Campos de Base de Datos
description: Entidad de compras de planes en el marketplace
tags: [coach360, database, schema, marketplace, purchase]
date: 2026-03-18
---

# Campos de Base de Datos - PlanPurchase

## Tabla: `plan_purchases`

Registra la compra de un plan por parte de una Persona. Una persona solo puede comprar una vez cada plan.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **purchaserId** | UUID | NO | - | FK a `persons.id` - Persona compradora |
| **planId** | UUID | NO | - | FK a `plans.id` - Plan comprado |
| **pricePaid** | DECIMAL(10,2) | NO | - | Precio pagado (0.00 si fue gratis) |
| **currency** | VARCHAR(3) | NO | 'USD' | Moneda del pago |
| **status** | purchaseStatus | NO | 'pending' | Estado de la compra |
| **paymentReceiptId** | UUID | SÍ | NULL | FK a `payment_receipts.id` (null si gratis) |
| **purchasedAt** | TIMESTAMP | NO | now() | Fecha/hora de la compra |
| **verifiedAt** | TIMESTAMP | SÍ | NULL | Cuándo se verificó el pago |
| **verifiedBy** | UUID | SÍ | NULL | Admin que verificó (users.id) |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Enum: purchaseStatus

```typescript
export const purchaseStatusEnum = pgEnum('purchase_status', [
  'pending',   // Pendiente de verificación de pago
  'verified',  // Pago verificado, compra completada
  'rejected',  // Pago rechazado
]);
```

### Estados

| status | Descripción |
|--------|-------------|
| `pending` | Esperando verificación del comprobante de pago |
| `verified` | Pago confirmado, acceso al plan activado |
| `rejected` | Comprobante rechazado, no hay acceso al plan |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **plan_purchases_pkey** | PRIMARY KEY | id | Identificador único |
| **plan_purchases_unique_idx** | UNIQUE | (purchaserId, planId) | Una compra por persona por plan |
| **plan_purchases_purchaser_id_idx** | INDEX | purchaserId | Búsquedas por comprador |
| **plan_purchases_plan_id_idx** | INDEX | planId | Búsquedas por plan |
| **plan_purchases_status_idx** | INDEX | status | Filtro por estado |
| **plan_purchases_purchased_at_idx** | INDEX | purchasedAt | Ordenamiento cronológico |

---

## Relaciones

### Relaciones N:1
- `planPurchases` → `persons` (comprador)
- `planPurchases` → `plans` (plan comprado)
- `planPurchases` → `paymentReceipts` (comprobante, opcional)

### Relaciones 1:N
- `planPurchases` → `planExecutions` (ejecución del plan)
- `planPurchases` → `reviews` (calificación)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                          PERSONS                                 │
│   id (PK), fullName, ...                                        │
└─────────────────────────────────────────────────────────────────┘
     │
     ├───┬── COMPRA ──────────────────────────────────────────────┐
     │   │                                                        │
     │   ▼                                                        │
     │ ┌───────────────────────────────────────────────────────┐ │
     │ │                    PLAN_PURCHASES                      │ │
     │ │  id (PK), purchaserId (FK), planId (FK)                │ │
     │ │  pricePaid, currency, status, paymentReceiptId (FK)    │ │
     │ │  purchasedAt, verifiedAt, verifiedBy                   │ │
     │ │  createdAt, updatedAt                                  │ │
     │ └───────────────────────────────────────────────────────┘ │
     │        │               │                                    │
     │        │               ├───┬── 1:1 ──────────────────────┐ │
     │        │               │   │                              │ │
     │        │               ▼   ▼                              │ │
     │        │         ┌─────────────────────┐                  │ │
     │        │         │  PAYMENT_RECEIPTS   │                  │ │
     │        │         │  (opcional)         │                  │ │
     │        │         └─────────────────────┘                  │ │
     │        │                                             │ │
     │        ├───┬── 1:N ──────────────────────────────────┐ │ │
     │        │   │                                            │ │ │
     │        │   ▼                                            │ │
     │        │ ┌──────────────────────────────────────────┐ │ │
     │        │ │            PLAN_EXECUTIONS               │ │ │
     │        │ └──────────────────────────────────────────┘ │ │
     │        │                                             │ │
     │        └───┬── 0:1 ──────────────────────────────────┐ │
     │            │                                          │ │
     │            ▼                                          │
     │      ┌─────────────┐                                   │
     │      │   REVIEWS   │                                   │
     │      └─────────────┘                                   │
     │                                                        │
     ▼                                                        │
┌─────────────────────────────────────────────────────────────────┐
│                            PLANS                                │
│   id (PK), creatorId, title, ...                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Crear Compra (gratis)
```typescript
await db.insert(planPurchases).values({
  purchaserId: person.id,
  planId: plan.id,
  pricePaid: '0.00',
  currency: 'USD',
  status: 'verified', // Gratis, se verifica automáticamente
  purchasedAt: new Date()
});
```

### Crear Compra (con pago pendiente)
```typescript
await db.insert(planPurchases).values({
  purchaserId: person.id,
  planId: plan.id,
  pricePaid: plan.price,
  currency: plan.currency,
  status: 'pending',
  paymentReceiptId: receipt.id
});
```

### Verificar Pago (Admin)
```typescript
await db.update(planPurchases)
  .set({ 
    status: 'verified',
    verifiedAt: new Date(),
    verifiedBy: adminUserId
  })
  .where(eq(planPurchases.id, purchaseId));
```

### Obtener Planes Comprados por Persona
```typescript
const purchases = await db.query.planPurchases.findMany({
  where: and(
    eq(planPurchases.purchaserId, personId),
    eq(planPurchases.status, 'verified')
  ),
  with: {
    plan: {
      with: {
        creator: true
      }
    }
  }
});
```

### Verificar si Persona ya Compró Plan
```typescript
const existingPurchase = await db.query.planPurchases.findFirst({
  where: and(
    eq(planPurchases.purchaserId, personId),
    eq(planPurchases.planId, planId)
  )
});

if (existingPurchase) {
  // Ya comprado
}
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "plan_purchases" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "purchaser_id" uuid NOT NULL,
    "plan_id" uuid NOT NULL,
    "price_paid" decimal(10,2) NOT NULL,
    "currency" varchar(3) DEFAULT 'USD' NOT NULL,
    "status" purchase_status DEFAULT 'pending' NOT NULL,
    "payment_receipt_id" uuid,
    "purchased_at" timestamp DEFAULT now() NOT NULL,
    "verified_at" timestamp,
    "verified_by" uuid,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "plan_purchases_purchaser_id_fkey" 
        FOREIGN KEY ("purchaser_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE,
    CONSTRAINT "plan_purchases_plan_id_fkey" 
        FOREIGN KEY ("plan_id") REFERENCES "plans"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE UNIQUE INDEX "plan_purchases_unique_idx" ON "plan_purchases"("purchaser_id", "plan_id");
CREATE INDEX "plan_purchases_purchaser_id_idx" ON "plan_purchases"("purchaser_id");
CREATE INDEX "plan_purchases_plan_id_idx" ON "plan_purchases"("plan_id");
CREATE INDEX "plan_purchases_status_idx" ON "plan_purchases"("status");
```

---

## Flujo de Compra

```
1. Persona selecciona plan
   ↓
2. Si plan.precio > 0:
   - Persona sube comprobante de pago
   - Se crea PaymentReceipt (status: pending)
   - Se crea PlanPurchase (status: pending)
   
   Si plan.precio = 0 (gratis):
   - Se crea PlanPurchase (status: verified)
   - Se crea PlanExecution (status: not_started)
   
3. Admin revisa comprobante:
   - Aprobado: PlanPurchase (verified) → Crear PlanExecution
   - Rechazado: PlanPurchase (rejected)
```

---

## 🔗 Navegación

**Anterior:** [[PersonSocialNetwork-DB-Fields]] - Redes sociales  
**Siguiente:** [[PlanExecution-DB-Fields]] - Ejecución de planes  
**Relacionados:** 
- [[Person-DB-Fields]] - Persona compradora
- [[Plan-DB-Fields]] - Plan comprado
- [[PaymentReceipt-DB-Fields]] - Comprobante de pago
- [[PlanExecution-DB-Fields]] - Ejecución
- [[Review-DB-Fields]] - Calificación

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
