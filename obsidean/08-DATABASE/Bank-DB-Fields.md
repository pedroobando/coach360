---
title: Bank - Campos de Base de Datos
description: Entidad de bancos disponibles por país para pagos
tags: [coach360, database, schema, payment, bank]
date: 2026-03-18
---

# Campos de Base de Datos - Bank

## Tabla: `banks`

Almacena los bancos disponibles en cada país para recibir pagos de los creadores.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **countryId** | UUID | NO | - | FK a `countries.id` - País del banco |
| **name** | VARCHAR(100) | NO | - | Nombre oficial del banco |
| **code** | VARCHAR(20) | SÍ | NULL | Código interno del banco (si aplica) |
| **swiftCode** | VARCHAR(20) | SÍ | NULL | Código SWIFT/BIC para transferencias internacionales |
| **isActive** | BOOLEAN | NO | true | Si el banco está activo |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **banks_pkey** | PRIMARY KEY | id | Identificador único |
| **banks_country_id_idx** | INDEX | countryId | Búsquedas por país |
| **banks_name_idx** | INDEX | name | Búsquedas por nombre |
| **banks_is_active_idx** | INDEX | isActive | Filtro por estado |

---

## Relaciones

### Relaciones N:1
- `banks` → `countries` (cada banco pertenece a un país)

### Relaciones 1:N
- `banks` → `bankAccounts` (cuentas asociadas al banco)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                         COUNTRIES                                │
│   id (PK), code, name, ...                                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                            BANKS                                 │
│   id (PK), countryId (FK), name, code, swiftCode, isActive     │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        BANK_ACCOUNTS                             │
│   id (PK), bankId (FK), accountNumber, accountType, ...        │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Bancos por País

### Venezuela (VE)
| code | name | swiftCode |
|------|------|-----------|
| BNC | Banco Nacional de Venezuela | BNV EVEC |
| BOD | Banco Occidental de Descuento | BOD VEVX |
| BPV | Banco Provincial | BPA VENE |
| VZLA | Banco de Venezuela | BNV VECX |

### Colombia (CO)
| code | name | swiftCode |
|------|------|-----------|
| BOGOTA | Banco de Bogotá | BBOGCOBB |
| DAVIVIENDA | Davivienda | davico |
| BANCOLOMBIA | Bancolombia | COLPC |

---

## Ejemplos de Uso

### Obtener Bancos de un País
```typescript
const banks = await db.query.banks.findMany({
  where: and(
    eq(banks.countryId, countryId),
    eq(banks.isActive, true)
  ),
  orderBy: asc(banks.name)
});
```

### Obtener Banco con Cuentas
```typescript
const bankWithAccounts = await db.query.banks.findFirst({
  where: eq(banks.id, bankId),
  with: {
    accounts: {
      where: eq(bankAccounts.isActive, true)
    }
  }
});
```

### Agregar Nuevo Banco
```typescript
await db.insert(banks).values({
  countryId: country.id,
  name: 'Banco Internacional',
  code: 'BI',
  swiftCode: 'BIINT',
  isActive: true
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "banks" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "country_id" uuid NOT NULL,
    "name" varchar(100) NOT NULL,
    "code" varchar(20),
    "swift_code" varchar(20),
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "banks_country_id_fkey" 
        FOREIGN KEY ("country_id") REFERENCES "countries"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "banks_country_id_idx" ON "banks"("country_id");
CREATE INDEX "banks_name_idx" ON "banks"("name");
CREATE INDEX "banks_is_active_idx" ON "banks"("is_active");
```

---

## Notas sobre SWIFT Code

> [!info] Código SWIFT/BIC
> El código SWIFT (Society for Worldwide Interbank Financial Telecommunication) es necesario para:
> - Transferencias internacionales
> - Identificar bancos de forma única a nivel mundial
> - Formato: 8-11 caracteres (BBBB CC LL XXX)
>   - BBBB: Código del banco
>   - CC: Código del país
>   - LL: Código de ubicación
>   - XXX: Código de sucursal (opcional)

---

## 🔗 Navegación

**Anterior:** [[Country-DB-Fields]] - Países  
**Siguiente:** [[BankAccount-DB-Fields]] - Cuentas bancarias  
**Relacionados:** 
- [[Country-DB-Fields]] - País padre
- [[BankAccount-DB-Fields]] - Cuentas del banco

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
