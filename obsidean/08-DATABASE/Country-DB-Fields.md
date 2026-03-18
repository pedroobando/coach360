---
title: Country - Campos de Base de Datos
description: Entidad de países disponibles para pagos y ubicaciones
tags: [coach360, database, schema, payment, country]
date: 2026-03-18
---

# Campos de Base de Datos - Country

## Tabla: `countries`

Almacena los países disponibles en la plataforma para definir ubicaciones de Personas y bancos para pagos.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **code** | VARCHAR(2) | NO | - | Código ISO 3166-1 alpha-2 (UNIQUE) |
| **name** | VARCHAR(100) | NO | - | Nombre oficial del país |
| **currency** | VARCHAR(3) | NO | - | Código de moneda ISO (VES, COP, MXN) |
| **currencySymbol** | VARCHAR(10) | SÍ | NULL | Símbolo de la moneda (Bs., $, etc.) |
| **phoneCode** | VARCHAR(5) | SÍ | NULL | Código telefónico internacional (+58, +57) |
| **isActive** | BOOLEAN | NO | true | Si el país está activo en la plataforma |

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
| **countries_pkey** | PRIMARY KEY | id | Identificador único |
| **countries_code_unique** | UNIQUE | code | Código ISO único |
| **countries_code_idx** | INDEX | code | Búsqueda por código |
| **countries_is_active_idx** | INDEX | isActive | Filtro por estado |

---

## Relaciones

### Relaciones 1:N
- `countries` → `banks` (bancos disponibles en el país)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                         COUNTRIES                                │
│   id (PK), code (UNIQUE, ISO 3166-1), name                      │
│   currency, currencySymbol, phoneCode, isActive                  │
│   createdAt, updatedAt                                          │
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
│   id (PK), bankId (FK), accountNumber, accountType, ...         │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Países Configurados (Ejemplo)

| code | name | currency | symbol | phoneCode |
|------|------|----------|--------|-----------|
| VE | Venezuela | VES | Bs. | +58 |
| CO | Colombia | COP | $ | +57 |
| MX | México | MXN | $ | +52 |
| AR | Argentina | ARS | $ | +54 |
| CL | Chile | CLP | $ | +56 |
| PE | Perú | PEN | S/ | +51 |
| EC | Ecuador | USD | $ | +593 |
| US | Estados Unidos | USD | $ | +1 |

---

## Ejemplos de Uso

### Obtener País por Código
```typescript
const country = await db.query.countries.findFirst({
  where: eq(countries.code, 'CO')
});
```

### Listar Países Activos
```typescript
const activeCountries = await db.query.countries.findMany({
  where: eq(countries.isActive, true),
  orderBy: asc(countries.name)
});
```

### Obtener Países con Bancos
```typescript
const countriesWithBanks = await db.query.countries.findMany({
  where: eq(countries.isActive, true),
  with: {
    banks: {
      where: eq(banks.isActive, true)
    }
  }
});
```

### Agregar Nuevo País
```typescript
await db.insert(countries).values({
  code: 'BR',
  name: 'Brasil',
  currency: 'BRL',
  currencySymbol: 'R$',
  phoneCode: '+55',
  isActive: true
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "countries" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "code" varchar(2) NOT NULL UNIQUE,
    "name" varchar(100) NOT NULL,
    "currency" varchar(3) NOT NULL,
    "currency_symbol" varchar(10),
    "phone_code" varchar(5),
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Índices
CREATE INDEX "countries_code_idx" ON "countries"("code");
CREATE INDEX "countries_is_active_idx" ON "countries"("is_active");
```

---

## Uso en Personas

> [!info] Ubicación de Persona
> El campo `country` en `persons` es un VARCHAR(100), no un FK.
> Esto permite flexibilidad sin necesidad de FK para países.

---

## 🔗 Navegación

**Anterior:** [[Review-DB-Fields]] - Calificaciones  
**Siguiente:** [[Bank-DB-Fields]] - Bancos  
**Relacionados:** 
- [[Bank-DB-Fields]] - Bancos por país
- [[BankAccount-DB-Fields]] - Cuentas bancarias

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
