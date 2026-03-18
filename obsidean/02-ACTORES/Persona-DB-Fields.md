---
title: Persona - Campos de Base de Datos
description: Entidad unificada del marketplace P2P - Estructura en base de datos
tags: [coach360, database, schema, persona, campos]
date: 2026-03-18
---

# Campos de Base de Datos - Persona

## Tabla: `persons`

Esta tabla unifica lo que anteriormente eran `coaches` y `athletes` en una sola entidad flexible. Una persona puede ser creador y/o consumidor de planes.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único de la persona |
| **userId** | TEXT | NO | - | FK a `auth.users` (UNIQUE) - Vínculo con autenticación |
| **fullName** | VARCHAR(255) | NO | - | Nombre completo de la persona |
| **phone** | VARCHAR(20) | NO | - | Teléfono de contacto |
| **dateOfBirth** | DATE | NO | - | Fecha de nacimiento |
| **bio** | TEXT | SÍ | NULL | Biografía o descripción personal |
| **avatarUrl** | VARCHAR(500) | SÍ | NULL | URL de la foto de perfil |
| **city** | VARCHAR(100) | SÍ | NULL | Ciudad de residencia |
| **country** | VARCHAR(100) | SÍ | NULL | País de residencia |

---

## Campos de Métricas

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **totalPlansCreated** | INTEGER | NO | 0 | Total de planes que ha creado (como CREADOR) |
| **totalPlansSold** | INTEGER | NO | 0 | Total de compras de sus planes (métricas de ventas) |
| **averageRating** | DECIMAL(3,2) | NO | 0.00 | Calificación promedio de sus planes (1.00 - 5.00) |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación del perfil |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización del perfil |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **persons_pkey** | PRIMARY KEY | id | Identificador único |
| **persons_user_id_unique_idx** | UNIQUE | userId | Un usuario = una persona |
| **persons_full_name_idx** | INDEX | fullName | Búsquedas por nombre |
| **persons_city_idx** | INDEX | city | Búsquedas por ubicación |
| **persons_country_idx** | INDEX | country | Búsquedas por país |
| **persons_created_at_idx** | INDEX | createdAt | Ordenamiento cronológico |

---

## Relaciones

### Relaciones 1:1
- `persons` ←→ `users` (cada persona pertenece a un usuario de auth)

### Relaciones 1:N (Como CREADOR)
- `persons` → `plans` (crea planes)
- `persons` → `trainingActivities` (catálogo de ejercicios)
- `persons` → `nutritionActivities` (catálogo de alimentos)

### Relaciones 1:N (Como CREADOR - Credenciales)
- `persons` → `personCertifications` (certificaciones deportivas)
- `persons` → `personSpecializations` (especializaciones por disciplina)
- `persons` → `personSocialNetworks` (redes sociales)

### Relaciones 1:N (Como CONSUMIDOR)
- `persons` → `planPurchases` (compra planes)
- `persons` → `reviews` (califica planes)

### Relaciones N:1 (Reversa)
- `planPurchases` → `persons` (comprador)
- `reviews` → `persons` (reviewer/revisor)

---

## Diagrama de Relaciones

```
┌──────────────────────────────────────────────────────────────────────┐
│                           USERS (Better Auth)                        │
│   id, name, email, emailVerified, image, role                        │
└──────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ 1:1
                                    ▼
┌──────────────────────────────────────────────────────────────────────┐
│                              PERSONS                                  │
│   id (PK), userId (FK, UNIQUE)                                       │
│   fullName, phone, dateOfBirth, bio, avatarUrl, city, country        │
│   totalPlansCreated, totalPlansSold, averageRating                   │
│   createdAt, updatedAt                                               │
└──────────────────────────────────────────────────────────────────────┘
     │
     ├───┬── CREA ──────────────────┬──────────────────────────────────┐
     │   │                           │                                  │
     │   ▼                           ▼                                  │
     │ ┌─────────────────┐  ┌─────────────────────┐                    │
     │ │      PLANS       │  │  TRAININGACTIVITIES │                    │
     │ │ (como creatorId)│  │  NUTRITIONACTIVITIES│                    │
     │ └─────────────────┘  └─────────────────────┘                    │
     │                                                             │
     ├───┬── TIENE CREDENCIALES ──────────────────────┐              │
     │   │                                             │              │
     │   ▼                                             ▼              │
     │ ┌───────────────────┐  ┌───────────────────┐                    │
     │ │PERSONCERTIFICATIONS│ │PERSONSPECIALIZATIONS│                  │
     │ └───────────────────┘  └───────────────────┘                    │
     │   │                                             │              │
     │   ▼                                             ▼              │
     │ ┌─────────────────────────────────────────────────────────────┐ │
     │ │              PERSONSOCIALNETWORKS                           │ │
     │ └─────────────────────────────────────────────────────────────┘ │
     │                                                             │
     └───┬── COMPRA ───────────────────────────────────────────────┐ │
         │                                                        │ │
         ▼                                                        ▼ │
   ┌─────────────────┐                                    ┌─────────────────┐
   │ PLANPURCHASES   │                                    │    REVIEWS      │
   │(como purchaserId│                                    │(como reviewerId) │
   └─────────────────┘                                    └─────────────────┘
```

---

## Enums Relacionados

### expertiseLevelEnum

```typescript
export const expertiseLevelEnum = pgEnum('expertise_level', [
  'beginner',     // Principiante
  'intermediate', // Intermedio
  'advanced',     // Avanzado
  'expert',       // Experto
]);
```

### socialNetworkTypeEnum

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

---

## Ejemplos de Uso

### Crear una Persona
```typescript
const newPerson = await db.insert(persons).values({
  userId: authUser.id,
  fullName: "Carlos Rodríguez",
  phone: "+56912345678",
  dateOfBirth: "1990-05-15",
  bio: "Entusiasta del running y CrossFit",
  city: "Santiago",
  country: "Chile"
});
```

### Obtener Perfil con Todas sus Relaciones
```typescript
const person = await db.query.persons.findFirst({
  where: eq(persons.id, personId),
  with: {
    // Credenciales
    certifications: true,
    specializations: true,
    socialNetworks: true,
    // Como creador
    createdPlans: {
      where: eq(plans.status, 'active')
    },
    trainingActivities: true,
    nutritionActivities: true,
    // Como consumidor
    purchases: {
      with: { plan: true }
    },
    reviews: true
  }
});
```

### Buscar Personas por Ubicación
```typescript
const nearbyPersons = await db.query.persons.findMany({
  where: and(
    eq(persons.country, 'Chile'),
    isNotNull(persons.city),
    sql`${persons.totalPlansCreated} > 0` // Solo creadores
  ),
  orderBy: desc(persons.averageRating)
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "persons" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "user_id" text NOT NULL,
    "full_name" varchar(255) NOT NULL,
    "phone" varchar(20) NOT NULL,
    "date_of_birth" date NOT NULL,
    "bio" text,
    "avatar_url" varchar(500),
    "city" varchar(100),
    "country" varchar(100),
    "total_plans_created" integer DEFAULT 0 NOT NULL,
    "total_plans_sold" integer DEFAULT 0 NOT NULL,
    "average_rating" decimal(3,2) DEFAULT 0 NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "persons_user_id_fkey" 
        FOREIGN KEY ("user_id") REFERENCES "users"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE UNIQUE INDEX "persons_user_id_unique_idx" ON "persons"("user_id");
CREATE INDEX "persons_full_name_idx" ON "persons"("full_name");
CREATE INDEX "persons_city_idx" ON "persons"("city");
CREATE INDEX "persons_country_idx" ON "persons"("country");
CREATE INDEX "persons_created_at_idx" ON "persons"("created_at");
```

---

## Diferencia con Modelo Anterior

### Antes (Modelo Coach-Atleta)
```
coaches (14 campos)
├── id, email, phone, username, etc.
└── Campos específicos: verificationStatus, specializations[], certifications[]

athletes (12 campos)
├── id, email, phone, username, etc.
└── Sin campos específicos
```

### Después (Modelo Persona)
```
persons (14 campos)
├── id, userId, fullName, phone, etc.
├── Métricas: totalPlansCreated, totalPlansSold, averageRating
└── Certificaciones/especializaciones → Tablas separadas (person_certifications, person_specializations)
```

**Ventajas del nuevo modelo:**
- ✅ Sin duplicación de datos (email, username en auth.users)
- ✅ Una persona = una fila (no importa si crea o consume)
- ✅ Roles fluidos (puedes ser creador y consumidor)
- ✅ Certificaciones opcionales (en tablas separadas)
- ✅ Métricas centralizadas

---

## 🔗 Navegación

**Anterior:** [[Persona]] - Definición del actor  
**Siguiente:** [[PersonCertification-DB-Fields]] - Certificaciones  
**Relacionados:** 
- [[PersonCertification-DB-Fields]] - Certificaciones deportivas
- [[PersonSpecialization-DB-Fields]] - Especializaciones
- [[PersonSocialNetwork-DB-Fields]] - Redes sociales
- [[PlanPurchase-DB-Fields]] - Compras de planes
- [[Review-DB-Fields]] - Calificaciones
- [[Plan-DB-Fields]] - Planes creados

---

*Última actualización: 2026-03-18*
*Versión: 2.0 - Modelo Marketplace P2P*
