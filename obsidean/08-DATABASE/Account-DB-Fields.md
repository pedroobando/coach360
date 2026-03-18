---
title: Account - Campos de Base de Datos
description: Entidad de cuentas OAuth/password del sistema Better Auth
tags: [coach360, database, schema, auth, account, oauth]
date: 2026-03-18
---

# Campos de Base de Datos - Account

## Tabla: `accounts`

Almacena las cuentas OAuth conectadas a un usuario (Google, GitHub, etc.) y contraseñas para autenticación email/password.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | TEXT | NO | - | PK - Identificador único |
| **accountId** | TEXT | NO | - | ID de la cuenta en el proveedor OAuth |
| **providerId** | TEXT | NO | - | ID del proveedor (google, github, etc.) |
| **userId** | TEXT | NO | - | FK a `users.id` - Usuario propietario |
| **accessToken** | TEXT | SÍ | NULL | Token de acceso OAuth |
| **refreshToken** | TEXT | SÍ | NULL | Token de refresh OAuth |
| **idToken** | TEXT | SÍ | NULL | ID Token (JWT) |
| **accessTokenExpiresAt** | TIMESTAMP | SÍ | NULL | Fecha de expiración del access token |
| **refreshTokenExpiresAt** | TIMESTAMP | SÍ | NULL | Fecha de expiración del refresh token |
| **scope** | TEXT | SÍ | NULL | Scopes OAuth concedidos |
| **password** | TEXT | SÍ | NULL | Hash de contraseña (para email/password) |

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
| **accounts_pkey** | PRIMARY KEY | id | Identificador único |
| **accounts_userId_idx** | INDEX | userId | Búsquedas por usuario |

---

## Relaciones

### Relaciones N:1
- `accounts` → `users` (cada cuenta pertenece a un usuario)

---

## Proveedores Soportados

| providerId | Descripción |
|------------|-------------|
| `google` | Google OAuth 2.0 |
| `github` | GitHub OAuth |
| `credentials` | Autenticación email/password |

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                           USERS                                  │
│   id (PK), name, email, ...                                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                          ACCOUNTS                                │
│   id (PK), providerId, accountId, userId (FK)                   │
│   accessToken, refreshToken, idToken, password                   │
│   createdAt, updatedAt                                           │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Obtener Cuentas de un Usuario
```typescript
const userAccounts = await db.query.accounts.findMany({
  where: eq(accounts.userId, userId)
});
```

### Verificar si Usuario tiene Contraseña
```typescript
const hasPassword = await db.query.accounts.findFirst({
  where: and(
    eq(accounts.userId, userId),
    eq(accounts.providerId, 'credentials'),
    isNotNull(accounts.password)
  )
});
```

### Vincular Cuenta OAuth
```typescript
await db.insert(accounts).values({
  id: generateId(),
  providerId: 'google',
  accountId: googleUser.id,
  userId: currentUser.id,
  accessToken: googleTokens.access_token,
  refreshToken: googleTokens.refresh_token,
  accessTokenExpiresAt: new Date(googleTokens.expiry_date),
  scope: 'email profile'
});
```

### Eliminar Cuenta OAuth Vinculada
```typescript
await db.delete(accounts).where(
  and(
    eq(accounts.userId, userId),
    eq(accounts.providerId, 'google')
  )
);
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "accounts" (
    "id" text PRIMARY KEY NOT NULL,
    "account_id" text NOT NULL,
    "provider_id" text NOT NULL,
    "user_id" text NOT NULL,
    "access_token" text,
    "refresh_token" text,
    "id_token" text,
    "access_token_expires_at" timestamp,
    "refresh_token_expires_at" timestamp,
    "scope" text,
    "password" text,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "accounts_user_id_fkey" 
        FOREIGN KEY ("user_id") REFERENCES "users"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "accounts_userId_idx" ON "accounts"("user_id");
```

---

## Notas de Seguridad

> [!warning] Manejo de Tokens
> - Los tokens OAuth son sensibles y deben tratarse como secretos
> - Nunca exponer tokens en logs o respuestas de API
> - Usar HTTPS para todas las comunicaciones OAuth
> - Implementar rotación de refresh tokens

> [!info] Contraseñas
> - El campo `password` almacena el hashbcrypt de la contraseña
> - No almacenar contraseñas en texto plano
> - Usar `bcrypt.compare()` para verificar contraseñas

---

## 🔗 Navegación

**Anterior:** [[Session-DB-Fields]] - Sesiones  
**Siguiente:** [[Verification-DB-Fields]] - Verificaciones  
**Relacionados:** 
- [[User-DB-Fields]] - Usuario padre
- [[Session-DB-Fields]] - Sesiones
- [[Verification-DB-Fields]] - Tokens de verificación

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
