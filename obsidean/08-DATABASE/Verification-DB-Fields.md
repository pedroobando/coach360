---
title: Verification - Campos de Base de Datos
description: Entidad de tokens de verificación de email del sistema Better Auth
tags: [coach360, database, schema, auth, verification, email]
date: 2026-03-18
---

# Campos de Base de Datos - Verification

## Tabla: `verifications`

Almacena los tokens de verificación de email (verificación de cuenta, reset de contraseña, etc.).

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | TEXT | NO | - | PK - Identificador único del token |
| **identifier** | TEXT | NO | - | Identificador (ej: email del usuario) |
| **value** | TEXT | NO | - | Valor del token (hash o token real) |
| **expiresAt** | TIMESTAMP | NO | - | Fecha/hora de expiración del token |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación del token |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **verifications_pkey** | PRIMARY KEY | id | Identificador único |
| **verifications_identifier_idx** | INDEX | identifier | Búsquedas por identificador |

---

## Relaciones

### Relaciones Independientes
- `verifications` no tiene FK a otras tablas. Opera a través de `identifier` (email).

---

## Tipos de Verificación

| identifier contiene | Descripción |
|---------------------|-------------|
| `verifier:email:{email}` | Verificación de email |
| `reset:password:{email}` | Reset de contraseña |
| `verify-signin:{email}` | Verificación de nuevo inicio de sesión |

---

## Ejemplos de Uso

### Crear Token de Verificación de Email
```typescript
const verificationToken = crypto.randomBytes(32).toString('hex');

await db.insert(verifications).values({
  id: generateId(),
  identifier: `verifier:email:${user.email}`,
  value: verificationToken,
  expiresAt: addHours(new Date(), 24) // 24 horas
});
```

### Verificar Token
```typescript
const token = await db.query.verifications.findFirst({
  where: and(
    eq(verifications.identifier, `verifier:email:${email}`),
    eq(verifications.value, providedToken),
    gt(verifications.expiresAt, new Date())
  )
});

if (token) {
  // Token válido - proceder con verificación
  await db.update(users)
    .set({ emailVerified: true })
    .where(eq(users.email, email));
  
  // Eliminar token usado
  await db.delete(verifications).where(eq(verifications.id, token.id));
}
```

### Crear Token de Reset de Contraseña
```typescript
const resetToken = crypto.randomBytes(32).toString('hex');

await db.insert(verifications).values({
  id: generateId(),
  identifier: `reset:password:${user.email}`,
  value: resetToken,
  expiresAt: addHours(new Date(), 1) // 1 hora (más corto para seguridad)
});
```

### Limpiar Tokens Expirados (Cron Job)
```typescript
await db.delete(verifications).where(
  lt(verifications.expiresAt, new Date())
);
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "verifications" (
    "id" text PRIMARY KEY NOT NULL,
    "identifier" text NOT NULL,
    "value" text NOT NULL,
    "expires_at" timestamp NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Índices
CREATE INDEX "verifications_identifier_idx" ON "verifications"("identifier");
```

---

## Notas de Seguridad

> [!warning] Validez de Tokens
> - Los tokens de verificación deben tener corta duración (1-24 horas)
> - Eliminar tokens inmediatamente después de usar
> - Limpiar tokens expirados periódicamente
> - Usar tokens criptográficamente seguros (min 32 bytes)

> [!tip] Mejores Prácticas
> - Enviar tokens por email ONLY (no mostrar en URL pública)
> - Implementar rate limiting en envío de tokens
> - Notificar al usuario por email cuando se usa un token
> - Registrar intentos fallidos de verificación

---

## 🔗 Navegación

**Anterior:** [[Account-DB-Fields]] - Cuentas OAuth  
**Siguiente:** [[Person-DB-Fields]] - Perfil de Persona  
**Relacionados:** 
- [[User-DB-Fields]] - Usuario
- [[Session-DB-Fields]] - Sesiones
- [[Account-DB-Fields]] - Cuentas

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
