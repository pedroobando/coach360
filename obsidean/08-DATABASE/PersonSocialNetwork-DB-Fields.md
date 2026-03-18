---
title: PersonSocialNetwork - Campos de Base de Datos
description: Entidad de redes sociales vinculadas a una Persona
tags: [coach360, database, schema, persona, social, network]
date: 2026-03-18
---

# Campos de Base de Datos - PersonSocialNetwork

## Tabla: `person_social_networks`

Almacena los enlaces a redes sociales y sitios web de una Persona. Sirve para que los consumidores conozcan más sobre el creador.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **personId** | UUID | NO | - | FK a `persons.id` - Persona dueña |
| **socialNetworkName** | VARCHAR(100) | NO | - | Nombre visible de la red social |
| **type** | socialNetworkType | NO | - | Tipo de red social |
| **socialNetworkUrl** | VARCHAR(500) | NO | - | URL completa del perfil |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **person_social_networks_pkey** | PRIMARY KEY | id | Identificador único |
| **person_social_networks_person_id_idx** | INDEX | personId | Búsquedas por persona |
| **person_social_networks_type_idx** | INDEX | type | Filtro por tipo |

---

## Relaciones

### Relaciones N:1
- `personSocialNetworks` → `persons` (cada red social pertenece a una persona)

---

## Enum: socialNetworkType

```typescript
export const socialNetworkTypeEnum = pgEnum('social_network_type', [
  'instagram',
  'facebook',
  'youtube',
  'twitter',
  'website',
  'tiktok',
  'linkedin',
  'other',
]);
```

### Descripción de Tipos

| type | Descripción | Icono típico |
|------|-------------|---------------|
| `instagram` | Perfil de Instagram | 📷 |
| `facebook` | Página o perfil de Facebook | 👤 |
| `youtube` | Canal de YouTube | 📺 |
| `twitter` | Perfil de Twitter/X | 🐦 |
| `website` | Sitio web personal | 🌐 |
| `tiktok` | Perfil de TikTok | 🎵 |
| `linkedin` | Perfil profesional de LinkedIn | 💼 |
| `other` | Otra red social | 🔗 |

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                           PERSONS                                │
│   id (PK), userId, fullName, ...                                │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  PERSON_SOCIAL_NETWORKS                          │
│   id (PK), personId (FK), socialNetworkName, type, url          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Agregar Red Social
```typescript
await db.insert(personSocialNetworks).values({
  personId: person.id,
  socialNetworkName: 'CarlosFit',
  type: 'instagram',
  socialNetworkUrl: 'https://instagram.com/carlosfit'
});
```

### Obtener Todas las Redes Sociales de Persona
```typescript
const networks = await db.query.personSocialNetworks.findMany({
  where: eq(personSocialNetworks.personId, personId)
});
```

### Verificar si Persona tiene YouTube
```typescript
const youtube = await db.query.personSocialNetworks.findFirst({
  where: and(
    eq(personSocialNetworks.personId, personId),
    eq(personSocialNetworks.type, 'youtube')
  )
});
```

### Actualizar URL de Red Social
```typescript
await db.update(personSocialNetworks)
  .set({ socialNetworkUrl: 'https://youtube.com/@newchannel' })
  .where(eq(personSocialNetworks.id, networkId));
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "person_social_networks" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "person_id" uuid NOT NULL,
    "social_network_name" varchar(100) NOT NULL,
    "type" social_network_type NOT NULL,
    "social_network_url" varchar(500) NOT NULL,
    
    CONSTRAINT "person_social_networks_person_id_fkey" 
        FOREIGN KEY ("person_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "person_social_networks_person_id_idx" ON "person_social_networks"("person_id");
CREATE INDEX "person_social_networks_type_idx" ON "person_social_networks"("type");
```

---

## Validación de URLs

> [!tip] Formato de URLs
> Las URLs deben ser válidas y accesibles. Se recomienda validar:
> - Que sea una URL válida (protocolo http:// o https://)
> - Que el dominio corresponda al tipo de red social
> - Que el perfil realmente exista

### Ejemplos de URLs válidas:

| type | URL ejemplo |
|------|------------|
| `instagram` | `https://instagram.com/username` |
| `youtube` | `https://youtube.com/@channel` |
| `tiktok` | `https://tiktok.com/@username` |
| `website` | `https://www.example.com` |

---

## 🔗 Navegación

**Anterior:** [[PersonSpecialization-DB-Fields]] - Especializaciones  
**Siguiente:** [[PlanPurchase-DB-Fields]] - Compras de planes  
**Relacionados:** 
- [[Person-DB-Fields]] - Persona padre
- [[PersonCertification-DB-Fields]] - Certificaciones
- [[PersonSpecialization-DB-Fields]] - Especializaciones

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
