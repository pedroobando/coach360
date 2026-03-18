---
title: PersonSpecialization - Campos de Base de Datos
description: Entidad de especializaciones deportivas por disciplina de una Persona
tags: [coach360, database, schema, persona, specialization]
date: 2026-03-18
---

# Campos de Base de Datos - PersonSpecialization

## Tabla: `person_specializations`

Almacena las especializaciones de una Persona por disciplina deportiva. Define en qué áreas tiene experiencia y nivel.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **personId** | UUID | NO | - | FK a `persons.id` - Persona dueña |
| **discipline** | VARCHAR(100) | NO | - | Disciplina deportiva (Running, CrossFit, etc.) |
| **level** | expertiseLevel | NO | 'beginner' | Nivel de expertise |
| **yearsExperience** | INTEGER | NO | 0 | Años de experiencia en la disciplina |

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
| **person_specializations_pkey** | PRIMARY KEY | id | Identificador único |
| **person_specializations_person_id_idx** | INDEX | personId | Búsquedas por persona |
| **person_specializations_discipline_idx** | INDEX | discipline | Búsquedas por disciplina |

---

## Relaciones

### Relaciones N:1
- `personSpecializations` → `persons` (cada especialización pertenece a una persona)

---

## Enum: expertiseLevel

```typescript
export const expertiseLevelEnum = pgEnum('expertise_level', [
  'beginner',     // Principiante (0-1 años)
  'intermediate', // Intermedio (1-3 años)
  'advanced',     // Avanzado (3-5 años)
  'expert',       // Experto (5+ años)
]);
```

---

## Disciplinas Soportadas

| Disciplina | Descripción |
|------------|-------------|
| Running | Carreras pedestres |
| Cycling | Ciclismo |
| Swimming | Natación |
| Triathlon | Triatlón |
| CrossFit | CrossFit |
| Strength | Fuerza general |
| Yoga | Yoga y flexibilidad |
| Nutrition | Nutrición deportiva |
| HIIT | Entrenamiento de alta intensidad |
| Functional | Entrenamiento funcional |
| Olympic Lifts | Levantamientos olímpicos |
| Mobility | Movilidad articular |

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                           PERSONS                                │
│   id (PK), userId, fullName, ...                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  PERSON_SPECIALIZATIONS                          │
│   id (PK), personId (FK), discipline, level, yearsExperience   │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Agregar Especialización
```typescript
await db.insert(personSpecializations).values({
  personId: person.id,
  discipline: 'Running',
  level: 'expert',
  yearsExperience: 8
});
```

### Obtener Especializaciones de Persona
```typescript
const specs = await db.query.personSpecializations.findMany({
  where: eq(personSpecializations.personId, personId),
  orderBy: [
    desc(personSpecializations.yearsExperience),
    desc(personSpecializations.level)
  ]
});
```

### Buscar Personas por Disciplina y Nivel
```typescript
const experts = await db.query.personSpecializations.findMany({
  where: and(
    eq(personSpecializations.discipline, 'CrossFit'),
    eq(personSpecializations.level, 'expert')
  ),
  with: {
    person: true // Incluir datos de la persona
  }
});
```

### Buscar Personas por Disciplina
```typescript
const runners = await db.query.personSpecializations.findMany({
  where: eq(personSpecializations.discipline, 'Running'),
  with: {
    person: {
      with: {
        createdPlans: {
          where: and(
            eq(plans.discipline, 'Running'),
            eq(plans.status, 'active')
          )
        }
      }
    }
  }
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "person_specializations" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "person_id" uuid NOT NULL,
    "discipline" varchar(100) NOT NULL,
    "level" expertise_level NOT NULL DEFAULT 'beginner',
    "years_experience" integer DEFAULT 0 NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "person_specializations_person_id_fkey" 
        FOREIGN KEY ("person_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "person_specializations_person_id_idx" ON "person_specializations"("person_id");
CREATE INDEX "person_specializations_discipline_idx" ON "person_specializations"("discipline");
```

---

## 🔗 Navegación

**Anterior:** [[PersonCertification-DB-Fields]] - Certificaciones  
**Siguiente:** [[PersonSocialNetwork-DB-Fields]] - Redes sociales  
**Relacionados:** 
- [[Person-DB-Fields]] - Persona padre
- [[PersonCertification-DB-Fields]] - Certificaciones
- [[PersonSocialNetwork-DB-Fields]] - Redes sociales

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
