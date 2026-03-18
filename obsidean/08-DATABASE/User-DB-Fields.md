---
title: User - Campos de Base de Datos
description: Entidad de usuario del sistema de autenticación Better Auth
tags: [coach360, database, schema, auth, user]
date: 2026-03-18
---

# Campos de Base de Datos - User

## Tabla: `users`

Entidad principal del sistema de autenticación de Better Auth. Cada usuario tiene un perfil de Persona asociado.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | TEXT | NO | - | PK - Identificador único (OAuth ID o generado) |
| **name** | TEXT | NO | - | Nombre del usuario |
| **email** | TEXT | NO | - | Email único del usuario |
| **emailVerified** | BOOLEAN | NO | false | Si el email ha sido verificado |
| **image** | TEXT | SÍ | NULL | URL de la foto de perfil |
| **role** | TEXT | SÍ | NULL | Rol del usuario (admin, user, etc.) |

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
| **users_pkey** | PRIMARY KEY | id | Identificador único |
| **users_email_unique** | UNIQUE | email | Un email por usuario |

---

## Relaciones

### Relaciones 1:1
- `users` → `persons` (cada usuario tiene un perfil de persona)

### Relaciones 1:N
- `users` → `sessions` (sesiones activas del usuario)
- `users` → `accounts` (cuentas OAuth conectadas)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                           USERS                                  │
│   id (PK), name, email (UNIQUE), emailVerified, image, role     │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
     │
     ├───┬── 1:1 ──────────────────────────────────────────────┐
     │   │                                                        │
     │   ▼                                                        │
     │ ┌─────────────────┐                                        │
     │ │     PERSONS      │                                        │
     │ │  (perfilMarketplace)│                                     │
     │ └─────────────────┘                                        │
     │                                                        │
     ├───┬── 1:N ──────────────────────────────────────────────┐ │
     │   │                                                        │
     │   ▼                                                        │
     │ ┌─────────────────────────────────────────────────────┐  │
     │ │                    SESSIONS                          │  │
     │ │  id, token, expiresAt, userId, ipAddress, userAgent  │  │
     │ └─────────────────────────────────────────────────────┘  │
     │                                                        │
     └───┬── 1:N ──────────────────────────────────────────────┐ │
         │                                                        │
         ▼                                                        │
   ┌─────────────────────────────────────────────────────────────┐ │
   │                      ACCOUNTS                              │ │
   │  id, providerId, accountId, userId, accessToken, etc.      │ │
   └─────────────────────────────────────────────────────────────┘ │
```

---

## Ejemplos de Uso

### Obtener Usuario con Persona y Sesiones
```typescript
const userWithProfile = await db.query.users.findFirst({
  where: eq(users.id, userId),
  with: {
    person: true, // Perfil de marketplace
    sessions: true // Sesiones activas
  }
});
```

### Buscar Usuario por Email
```typescript
const user = await db.query.users.findFirst({
  where: eq(users.email, 'user@example.com')
});
```

### Crear Usuario (registro)
```typescript
const newUser = await db.insert(users).values({
  id: generateId(), // o ID de OAuth
  name: 'Carlos Rodríguez',
  email: 'carlos@example.com',
  emailVerified: false
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "users" (
    "id" text PRIMARY KEY NOT NULL,
    "name" text NOT NULL,
    "email" text NOT NULL UNIQUE,
    "email_verified" boolean DEFAULT false NOT NULL,
    "image" text,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    "role" text
);
```

---

## Notas sobre Better Auth

> [!info] Integración con Better Auth
> Esta tabla es gestionada por Better Auth. Los campos `emailVerified`, `sessions`, y `accounts` son mantenidos automáticamente por el plugin de autenticación.
> 
> No modificar manualmente los campos de esta tabla. Usar siempre los métodos proporcionados por Better Auth.

---

## 🔗 Navegación

**Anterior:** [[ÍNDICE - Entidades de Base de Datos]]  
**Siguiente:** [[Session-DB-Fields]] - Sesiones activas  
**Relacionados:** 
- [[Session-DB-Fields]] - Sesiones
- [[Account-DB-Fields]] - Cuentas OAuth
- [[Verification-DB-Fields]] - Verificaciones
- [[Person-DB-Fields]] - Perfil de Persona

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
