---
title: Session - Campos de Base de Datos
description: Entidad de sesiones activas del sistema de autenticación Better Auth
tags: [coach360, database, schema, auth, session]
date: 2026-03-18
---

# Campos de Base de Datos - Session

## Tabla: `sessions`

Almacena las sesiones activas de los usuarios. Cada usuario puede tener múltiples sesiones simultáneas (ej: móvil + desktop).

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | TEXT | NO | - | PK - Identificador único de la sesión |
| **token** | TEXT | NO | - | Token único de la sesión (UNIQUE) |
| **expiresAt** | TIMESTAMP | NO | - | Fecha/hora de expiración de la sesión |
| **userId** | TEXT | NO | - | FK a `users.id` - Usuario propietario |
| **ipAddress** | TEXT | SÍ | NULL | Dirección IP del cliente |
| **userAgent** | TEXT | SÍ | NULL | User-Agent del navegador/cliente |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación de la sesión |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **sessions_pkey** | PRIMARY KEY | id | Identificador único |
| **sessions_token_unique** | UNIQUE | token | Token único por sesión |
| **sessions_userId_idx** | INDEX | userId | Búsquedas por usuario |

---

## Relaciones

### Relaciones N:1
- `sessions` → `users` (cada sesión pertenece a un usuario)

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
│                          SESSIONS                                │
│   id (PK), token (UNIQUE), expiresAt, userId (FK)              │
│   ipAddress, userAgent, createdAt, updatedAt                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Enums/Valores Posibles

### No aplica
Las sesiones no tienen enums definidos. Los valores de estado se determinan por la fecha de expiración:
- **Activa**: `expiresAt > NOW()`
- **Expirada**: `expiresAt <= NOW()`

---

## Ejemplos de Uso

### Obtener Sesiones Activas de un Usuario
```typescript
const activeSessions = await db.query.sessions.findMany({
  where: and(
    eq(sessions.userId, userId),
    gt(sessions.expiresAt, new Date())
  ),
  orderBy: desc(sessions.createdAt)
});
```

### Invalidar Todas las Sesiones de un Usuario
```typescript
await db.delete(sessions).where(eq(sessions.userId, userId));
```

### Invalidar Sesión Específica
```typescript
await db.delete(sessions).where(eq(sessions.token, sessionToken));
```

### Crear Nueva Sesión
```typescript
const newSession = await db.insert(sessions).values({
  id: generateSessionId(),
  token: generateSecureToken(),
  expiresAt: addDays(new Date(), 30), // 30 días
  userId: user.id,
  ipAddress: request.ip,
  userAgent: request.headers['user-agent']
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "sessions" (
    "id" text PRIMARY KEY NOT NULL,
    "expires_at" timestamp NOT NULL,
    "token" text NOT NULL UNIQUE,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    "ip_address" text,
    "user_agent" text,
    "user_id" text NOT NULL,
    
    CONSTRAINT "sessions_user_id_fkey" 
        FOREIGN KEY ("user_id") REFERENCES "users"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "sessions_userId_idx" ON "sessions"("user_id");
```

---

## Casos de Uso Comunes

1. **Gestión de sesiones múltiples**: Permitir al usuario ver y cerrar sesiones activas
2. **Seguridad**: Detectar accesos desde nuevas ubicaciones/IPs
3. **Logout global**: Invalidar todas las sesiones al cambiar contraseña
4. **Refresh tokens**: Mantener sesiones largas con refresh periódico

---

## 🔗 Navegación

**Anterior:** [[User-DB-Fields]] - Usuario  
**Siguiente:** [[Account-DB-Fields]] - Cuentas OAuth  
**Relacionados:** 
- [[User-DB-Fields]] - Usuario padre
- [[Verification-DB-Fields]] - Tokens de verificación

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
