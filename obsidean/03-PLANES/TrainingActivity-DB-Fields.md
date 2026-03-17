---
title: TrainingActivity - Catálogo del Coach
description: Actividades de entrenamiento reutilizables creadas por el coach
tags: [coach360, database, training-activity, entity, catalog]
date: 2026-03-15
---

# TrainingActivity (Catálogo)

> [!info] Catálogo Maestro
> Actividades de entrenamiento creadas por el coach para reutilizar en múltiples planes.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440600` |
| `coachId` | UUID | FK al Coach creador | `550e8400-e29b-41d4-a716-446655440001` |

### Contenido

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `name` | String | Nombre de la actividad | `Series 800m`, `Trote suave` |

### Estado

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `isActive` | Boolean | Activa en el catálogo | `true` |

### Metadatos

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `createdAt` | DateTime | Fecha de creación | `2024-03-12T10:30:00Z` |
| `updatedAt` | DateTime | Última modificación | `2024-03-15T14:20:00Z` |

## Relaciones

> [!important] Relaciones
> 
- **[[Persona|Coach]]** - Persona propietaria del catálogo
- **[[TrainingBlockActivity-DB-Fields|TrainingBlockActivity]]** - Instancias en planes

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440600",
  "coachId": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Series 800m",
  "isActive": true,
  "createdAt": "2024-03-12T10:30:00Z",
  "updatedAt": "2024-03-12T10:30:00Z"
}
```

## Ejemplos de Actividades

```json
[
  { "name": "Trote suave" },
  { "name": "Series 400m" },
  { "name": "Series 800m" },
  { "name": "Carrera continua" },
  { "name": "Movilidad articular" },
  { "name": "Estiramientos" },
  { "name": "Burpees" },
  { "name": "Sentadillas" }
]
```

## Ventaja del Catálogo

> [!tip] Reutilización
> El coach crea "Series 800m" una vez y la usa en múltiples planes con diferentes configuraciones (cantidad, ritmo, descanso) mediante TrainingBlockActivity.

---

*Última actualización: 2026-03-15*
