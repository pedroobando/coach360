---
title: Review - Campos de Base de Datos
description: Entidad de calificaciones y reseñas de planes
tags: [coach360, database, schema, marketplace, review, rating]
date: 2026-03-18
---

# Campos de Base de Datos - Review

## Tabla: `reviews`

Almacena las calificaciones (1-5 estrellas) y comentarios que una Persona puede dejar sobre un plan que ha comprado y potencialmente ejecutado.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **planId** | UUID | NO | - | FK a `plans.id` - Plan calificado |
| **reviewerId** | UUID | NO | - | FK a `persons.id` - Persona que califica |
| **purchaseId** | UUID | NO | - | FK a `plan_purchases.id` - Compra asociada |
| **rating** | INTEGER | NO | - | Calificación (1-5 estrellas) |
| **comment** | TEXT | SÍ | NULL | Comentario/opinión |
| **isVisible** | BOOLEAN | NO | true | Si la review es visible públicamente |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Validaciones

- `rating` debe estar entre 1 y 5
- Una persona solo puede calificar un plan una vez (a través de `purchaseId`)

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **reviews_pkey** | PRIMARY KEY | id | Identificador único |
| **reviews_plan_id_idx** | INDEX | planId | Búsquedas por plan |
| **reviews_reviewer_id_idx** | INDEX | reviewerId | Búsquedas por reviewer |
| **reviews_purchase_id_idx** | INDEX | purchaseId | Búsqueda por compra |
| **reviews_rating_idx** | INDEX | rating | Filtro por calificación |
| **reviews_created_at_idx** | INDEX | createdAt | Ordenamiento cronológico |

---

## Relaciones

### Relaciones N:1
- `reviews` → `plans` (plan calificado)
- `reviews` → `persons` (persona que califica)
- `reviews` → `planPurchases` (compra asociada)

### Relaciones 1:1
- `reviews` ←→ `planPurchases` (una compra puede tener una review)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                          PERSONS                                 │
│   id (PK), fullName, ...                                        │
└─────────────────────────────────────────────────────────────────┘
     │
     │ 1:N (califica)
     ▼
┌─────────────────────────────────────────────────────────────────┐
│                           REVIEWS                                │
│   id (PK), planId (FK), reviewerId (FK), purchaseId (FK)        │
│   rating (1-5), comment, isVisible                             │
│   createdAt, updatedAt                                           │
└─────────────────────────────────────────────────────────────────┘
     │
     └──┬── N:1 ──────────────────────────────────────────────┐
        │                                                        │
        ▼                                                        ▼
┌─────────────────────┐                          ┌─────────────────────┐
│       PLANS         │                          │   PLAN_PURCHASES    │
│   id (PK), ...      │                          │   id (PK), ...      │
└─────────────────────┘                          └─────────────────────┘
```

---

## Ejemplos de Uso

### Crear Review
```typescript
await db.insert(reviews).values({
  planId: plan.id,
  reviewerId: person.id,
  purchaseId: purchase.id,
  rating: 5,
  comment: 'Excelente plan! Muy bien estructurado y fácil de seguir.'
});
```

### Obtener Reviews de un Plan
```typescript
const planReviews = await db.query.reviews.findMany({
  where: and(
    eq(reviews.planId, planId),
    eq(reviews.isVisible, true)
  ),
  with: {
    reviewer: {
      columns: {
        fullName: true,
        avatarUrl: true
      }
    }
  },
  orderBy: desc(reviews.createdAt)
});
```

### Obtener Reviews con Promedio (para Plan)
```typescript
const stats = await db.query.reviews.findMany({
  where: and(
    eq(reviews.planId, planId),
    eq(reviews.isVisible, true)
  ),
  columns: {
    rating: true
  }
});

const averageRating = stats.reduce((sum, r) => sum + r.rating, 0) / stats.length;
const totalReviews = stats.length;
```

### Actualizar Review
```typescript
await db.update(reviews)
  .set({ 
    rating: 4,
    comment: 'Actualicé mi opinión después de terminar el plan.'
  })
  .where(eq(reviews.id, reviewId));
```

### Ocultar Review (Moderación)
```typescript
await db.update(reviews)
  .set({ isVisible: false })
  .where(eq(reviews.id, reviewId));
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "reviews" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "plan_id" uuid NOT NULL,
    "reviewer_id" uuid NOT NULL,
    "purchase_id" uuid NOT NULL,
    "rating" integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
    "comment" text,
    "is_visible" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "reviews_plan_id_fkey" 
        FOREIGN KEY ("plan_id") REFERENCES "plans"("id") 
        ON DELETE CASCADE,
    CONSTRAINT "reviews_reviewer_id_fkey" 
        FOREIGN KEY ("reviewer_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE,
    CONSTRAINT "reviews_purchase_id_fkey" 
        FOREIGN KEY ("purchase_id") REFERENCES "plan_purchases"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "reviews_plan_id_idx" ON "reviews"("plan_id");
CREATE INDEX "reviews_reviewer_id_idx" ON "reviews"("reviewer_id");
CREATE INDEX "reviews_purchase_id_idx" ON "reviews"("purchase_id");
CREATE INDEX "reviews_rating_idx" ON "reviews"("rating");
```

---

## Actualización de averageRating del Plan

> [!tip] Trigger o Cloud Function
> Cuando se crea/actualiza/eliminа una review, actualizar `plans.averageRating`:
> 
> ```sql
> UPDATE plans
> SET average_rating = (
>   SELECT AVG(rating)::decimal(3,2)
>   FROM reviews
>   WHERE plan_id = plans.id
>     AND is_visible = true
> )
> WHERE id = :planId;
> ```

---

## Guía de Calificaciones

| Rating | Significado | Ejemplo |
|--------|-------------|---------|
| ⭐ 1 | Malo | No útil, mal estructurado |
| ⭐ 2 | Regular | Tiene problemas |
| ⭐ 3 | Aceptable | Cumple lo básico |
| ⭐ 4 | Bueno | Recomendable |
| ⭐ 5 | Excelente | Superó expectativas |

---

## 🔗 Navegación

**Anterior:** [[PaymentReceipt-DB-Fields]] - Comprobante de pago  
**Siguiente:** [[Country-DB-Fields]] - Países  
**Relacionados:** 
- [[Plan-DB-Fields]] - Plan calificado
- [[Person-DB-Fields]] - Persona que califica
- [[PlanPurchase-DB-Fields]] - Compra asociada

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
