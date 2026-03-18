---
title: BankAccount - Campos de Base de Datos
description: Entidad de cuentas bancarias para pagos a creadores
tags: [coach360, database, schema, payment, bank, account]
date: 2026-03-18
---

# Campos de Base de Datos - BankAccount

## Tabla: `bank_accounts`

Almacena las cuentas bancarias donde los creadores reciben sus pagos. Una Persona puede tener múltiples cuentas en diferentes bancos/países.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **bankId** | UUID | NO | - | FK a `banks.id` - Banco asociado |
| **accountNumber** | VARCHAR(50) | NO | - | Número de cuenta |
| **accountType** | accountType | NO | - | Tipo de cuenta |
| **accountHolder** | VARCHAR(255) | NO | - | Nombre del titular de la cuenta |
| **holderId** | VARCHAR(50) | NO | - | Cédula/RIF/DNI del titular |
| **holderIdType** | VARCHAR(20) | SÍ | NULL | Tipo de identificación (V, E, J, RIF, etc.) |
| **email** | VARCHAR(100) | SÍ | NULL | Email para notificaciones |
| **phone** | VARCHAR(20) | SÍ | NULL | Teléfono de contacto |
| **instructions** | TEXT | SÍ | NULL | Instrucciones adicionales específicas |
| **isDefault** | BOOLEAN | NO | false | Cuenta por defecto para el país |
| **isActive** | BOOLEAN | NO | true | Si la cuenta está activa |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Enum: accountType

```typescript
export const accountTypeEnum = pgEnum('account_type', [
  'ahorros',    // Cuenta de ahorros
  'corriente',  // Cuenta corriente
]);
```

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **bank_accounts_pkey** | PRIMARY KEY | id | Identificador único |
| **bank_accounts_bank_id_idx** | INDEX | bankId | Búsquedas por banco |
| **bank_accounts_is_active_idx** | INDEX | isActive | Filtro por estado |
| **bank_accounts_is_default_idx** | INDEX | isDefault | Cuenta por defecto |

---

## Relaciones

### Relaciones N:1
- `bankAccounts` → `banks` (cada cuenta pertenece a un banco)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                            BANKS                                 │
│   id (PK), countryId, name, code, swiftCode, ...                │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        BANK_ACCOUNTS                            │
│   id (PK), bankId (FK), accountNumber, accountType             │
│   accountHolder, holderId, holderIdType                         │
│   email, phone, instructions                                    │
│   isDefault, isActive, createdAt, updatedAt                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Agregar Cuenta Bancaria a Creador
```typescript
await db.insert(bankAccounts).values({
  bankId: bank.id,
  accountNumber: '0102-3456-7890-1234-5678',
  accountType: 'corriente',
  accountHolder: 'Carlos Alberto Rodriguez Perez',
  holderId: 'V-12345678',
  holderIdType: 'V',
  email: 'carlos@email.com',
  phone: '+584121234567',
  instructions: 'Transferir solo en horario bancario',
  isDefault: true,
  isActive: true
});
```

### Obtener Cuentas de un Banco
```typescript
const accounts = await db.query.bankAccounts.findMany({
  where: and(
    eq(bankAccounts.bankId, bankId),
    eq(bankAccounts.isActive, true)
  ),
  with: {
    bank: {
      with: {
        country: true
      }
    }
  }
});
```

### Obtener Cuenta por Defecto de País
```typescript
const defaultAccount = await db.query.bankAccounts.findFirst({
  where: and(
    eq(bankAccounts.bank.countryId, countryId),
    eq(bankAccounts.isDefault, true),
    eq(bankAccounts.isActive, true)
  ),
  with: {
    bank: true
  }
});
```

### Cambiar Cuenta por Defecto
```typescript
// Primero, quitar defecto de todas las cuentas del banco
await db.update(bankAccounts)
  .set({ isDefault: false })
  .where(eq(bankAccounts.bankId, bankId));

// Establecer nueva cuenta por defecto
await db.update(bankAccounts)
  .set({ isDefault: true })
  .where(eq(bankAccounts.id, accountId));
```

### Desactivar Cuenta
```typescript
await db.update(bankAccounts)
  .set({ isActive: false })
  .where(eq(bankAccounts.id, accountId));
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "bank_accounts" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "bank_id" uuid NOT NULL,
    "account_number" varchar(50) NOT NULL,
    "account_type" account_type NOT NULL,
    "account_holder" varchar(255) NOT NULL,
    "holder_id" varchar(50) NOT NULL,
    "holder_id_type" varchar(20),
    "email" varchar(100),
    "phone" varchar(20),
    "instructions" text,
    "is_default" boolean DEFAULT false NOT NULL,
    "is_active" boolean DEFAULT true NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "bank_accounts_bank_id_fkey" 
        FOREIGN KEY ("bank_id") REFERENCES "banks"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "bank_accounts_bank_id_idx" ON "bank_accounts"("bank_id");
CREATE INDEX "bank_accounts_is_active_idx" ON "bank_accounts"("is_active");
CREATE INDEX "bank_accounts_is_default_idx" ON "bank_accounts"("is_default");
```

---

## Tipos de Identificación por País

| País | Types comunes |
|------|--------------|
| Venezuela | V (Venezolano), E (Extranjero), J (Jurídico), RIF |
| Colombia | CC (Cédula ciudadanía), NIT, CE (Cédula estrangearía) |
| México | CURP, RFC |
| Chile | RUT |
| Perú | DNI, RUC |

---

## Ejemplo de Instrucciones de Pago

```
Instrucciones para realizar depósito:
- Solo transferencias a cuentas del mismo banco son inmediatas
- Transferencias interbancarias pueden tomar 24-48 horas
- Conserve el comprobante de pago
- Use su número de cédula como referencia
```

---

## 🔗 Navegación

**Anterior:** [[Bank-DB-Fields]] - Bancos  
**Siguiente:** [[Plan-DB-Fields]] - Planes (volver a core)  
**Relacionados:** 
- [[Bank-DB-Fields]] - Banco padre
- [[Country-DB-Fields]] - País del banco
- [[PaymentReceipt-DB-Fields]] - Comprobantes de pago

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
