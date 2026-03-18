---
title: PaymentReceipt - Campos de Base de Datos
description: Entidad de comprobantes de pago para planes de pago
tags: [coach360, database, schema, marketplace, payment, receipt]
date: 2026-03-18
---

# Campos de Base de Datos - PaymentReceipt

## Tabla: `payment_receipts`

Almacena los comprobantes de pago cuando una Persona compra un plan de pago. Los planes gratis no requieren comprobante.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **userId** | UUID | NO | - | FK a `persons.id` - Persona que realizó el pago |
| **planId** | UUID | NO | - | FK a `plans.id` - Plan asociado |
| **amount** | DECIMAL(10,2) | NO | - | Monto del depósito |
| **currency** | VARCHAR(3) | NO | 'USD' | Moneda del pago |
| **receiptImageUrl** | VARCHAR(500) | NO | - | URL de la imagen del comprobante (MinIO) |
| **referenceNumber** | VARCHAR(100) | SÍ | NULL | Número de referencia del depósito |
| **bankName** | VARCHAR(100) | SÍ | NULL | Banco desde donde se hizo el depósito |
| **depositDate** | DATE | SÍ | NULL | Fecha del depósito |
| **notes** | TEXT | SÍ | NULL | Notas del comprador |
| **status** | receiptStatus | NO | 'pending' | Estado de revisión |
| **reviewedBy** | UUID | SÍ | NULL | Admin que revisó (users.id) |
| **reviewNotes** | TEXT | SÍ | NULL | Motivo si fue rechazado |
| **reviewedAt** | TIMESTAMP | SÍ | NULL | Cuándo se revisó |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Enum: receiptStatus

```typescript
export const receiptStatusEnum = pgEnum('receipt_status', [
  'pending',  // Pendiente de revisión
  'verified', // Verificado
  'rejected', // Rechazado
]);
```

### Estados

| status | Descripción |
|--------|-------------|
| `pending` | Esperando revisión por admin |
| `verified` | Comprobante válido, procede el pago |
| `rejected` | Comprobante inválido o no coincide |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **payment_receipts_pkey** | PRIMARY KEY | id | Identificador único |
| **payment_receipts_user_id_idx** | INDEX | userId | Búsquedas por usuario |
| **payment_receipts_plan_id_idx** | INDEX | planId | Búsquedas por plan |
| **payment_receipts_status_idx** | INDEX | status | Filtro por estado |
| **payment_receipts_reference_number_idx** | INDEX | referenceNumber | Búsqueda por referencia |
| **payment_receipts_created_at_idx** | INDEX | createdAt | Ordenamiento cronológico |

---

## Relaciones

### Relaciones N:1
- `paymentReceipts` → `persons` (persona que subió el comprobante)
- `paymentReceipts` → `plans` (plan asociado)

### Relaciones 1:N (Reversa)
- `planPurchases` ← `paymentReceipts` (una compra puede tener un comprobante)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                          PERSONS                                 │
│   id (PK), fullName, ...                                        │
└─────────────────────────────────────────────────────────────────┘
     │
     ├───┬── SUBE ───────────────────────────────────────────────┐
     │   │                                                         │
     │   ▼                                                         │
     │ ┌────────────────────────────────────────────────────────┐│
     │ │                   PAYMENT_RECEIPTS                      ││
     │ │  id (PK), userId (FK), planId (FK)                     ││
     │ │  amount, currency, receiptImageUrl                      ││
     │ │  referenceNumber, bankName, depositDate                  ││
     │ │  status, reviewedBy, reviewNotes, reviewedAt             ││
     │ │  createdAt, updatedAt                                   ││
     │ └────────────────────────────────────────────────────────┘│
     │         │                                                     │
     │         ▼                                                     │
     │   referenced by                                               │
     │         │                                                     │
     │   ┌──────────────────────────────────────────────────────┐  │
     │   │                   PLAN_PURCHASES                      │  │
     │   │  paymentReceiptId (FK) ──────────────────────────────►│  │
     │   └──────────────────────────────────────────────────────┘  │
     │                                                            │
     ▼                                                            │
┌─────────────────────────────────────────────────────────────────┐
│                            PLANS                                │
│   id (PK), title, price, ...                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Subir Comprobante
```typescript
await db.insert(paymentReceipts).values({
  userId: person.id,
  planId: plan.id,
  amount: plan.price,
  currency: 'USD',
  receiptImageUrl: 'https://minio.example.com/receipts/receipt-123.jpg',
  referenceNumber: 'DEP-2024-001234',
  bankName: 'Banco Nacional',
  depositDate: '2024-01-15',
  notes: 'Depósito realizado en ventanilla'
});
```

### Revisar Comprobante - Aprobar
```typescript
await db.update(paymentReceipts)
  .set({ 
    status: 'verified',
    reviewedBy: adminUserId,
    reviewedAt: new Date()
  })
  .where(eq(paymentReceipts.id, receiptId));
```

### Revisar Comprobante - Rechazar
```typescript
await db.update(paymentReceipts)
  .set({ 
    status: 'rejected',
    reviewedBy: adminUserId,
    reviewNotes: 'El monto no coincide con el precio del plan',
    reviewedAt: new Date()
  })
  .where(eq(paymentReceipts.id, receiptId));
```

### Obtener Comprobantes Pendientes
```typescript
const pendingReceipts = await db.query.paymentReceipts.findMany({
  where: eq(paymentReceipts.status, 'pending'),
  with: {
    user: true,
    plan: true
  },
  orderBy: asc(paymentReceipts.createdAt)
});
```

### Buscar por Número de Referencia
```typescript
const receipt = await db.query.paymentReceipts.findFirst({
  where: eq(paymentReceipts.referenceNumber, 'DEP-2024-001234')
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "payment_receipts" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "user_id" uuid NOT NULL,
    "plan_id" uuid NOT NULL,
    "amount" decimal(10,2) NOT NULL,
    "currency" varchar(3) DEFAULT 'USD' NOT NULL,
    "receipt_image_url" varchar(500) NOT NULL,
    "reference_number" varchar(100),
    "bank_name" varchar(100),
    "deposit_date" date,
    "notes" text,
    "status" receipt_status DEFAULT 'pending' NOT NULL,
    "reviewed_by" uuid,
    "review_notes" text,
    "reviewed_at" timestamp,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "payment_receipts_user_id_fkey" 
        FOREIGN KEY ("user_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE,
    CONSTRAINT "payment_receipts_plan_id_fkey" 
        FOREIGN KEY ("plan_id") REFERENCES "plans"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "payment_receipts_user_id_idx" ON "payment_receipts"("user_id");
CREATE INDEX "payment_receipts_plan_id_idx" ON "payment_receipts"("plan_id");
CREATE INDEX "payment_receipts_status_idx" ON "payment_receipts"("status");
CREATE INDEX "payment_receipts_reference_number_idx" ON "payment_receipts"("reference_number");
```

---

## Validación de Comprobantes

> [!tip] Checklist de Verificación Admin
> Al revisar un comprobante, verificar:
> 1. ✅ El monto coincide con `plan.price`
> 2. ✅ La moneda coincide con `plan.currency`
> 3. ✅ La fecha es reciente (últimos 7 días)
> 4. ✅ El número de referencia no está duplicado
> 5. ✅ La imagen es legible y muestra todos los datos

---

## Flujo de Pago

```
1. Persona selecciona plan de pago
   ↓
2. Persona realiza depósito/transferencia al banco del creador
   ↓
3. Persona sube comprobante:
   - receiptImageUrl (imagen del comprobante)
   - referenceNumber (número de referencia del banco)
   - amount, bankName, depositDate
   ↓
4. Admin revisa:
   - Aprobado → PlanPurchase (verified) → PlanExecution
   - Rechazado → PlanPurchase (rejected), notify user
```

---

## 🔗 Navegación

**Anterior:** [[PlanExecution-DB-Fields]] - Ejecución de plan  
**Siguiente:** [[Review-DB-Fields]] - Calificaciones  
**Relacionados:** 
- [[Person-DB-Fields]] - Persona que paga
- [[Plan-DB-Fields]] - Plan asociado
- [[PlanPurchase-DB-Fields]] - Compra que referencia el comprobante

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
