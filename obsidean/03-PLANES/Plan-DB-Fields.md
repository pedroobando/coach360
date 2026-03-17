---
title: Plan - Entidad Core
description: Entidad base que representa un plan de entrenamiento o nutrición
tags: [coach360, database, plan, entity, core]
date: 2026-03-15
---

# Plan (Entidad Core)

> [!info] Entidad Principal
> Representa la cabecera base de cualquier plan creado por un coach. Puede ser de entrenamiento o nutrición.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único del plan | `550e8400-e29b-41d4-a716-446655440100` |
| `coachId` | UUID | FK al Coach creador | `550e8400-e29b-41d4-a716-446655440001` |

### Clasificación

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `planType` | Enum | Tipo de plan | `group`, `individual` |
| `planCategory` | Enum | Categoría del plan | `training`, `nutrition` |

### Contenido

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `title` | String | Título descriptivo | `Maratón 42k - 12 Semanas` |
| `description` | Text | Descripción detallada | `Plan completo para primer maratón...` |
| `discipline` | String | Disciplina deportiva | `Running`, `Crossfit` |

### Duración

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `durationWeeks` | Integer | Duración en semanas | `12` |

### Estado

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `status` | Enum | Estado del plan | `draft`, `active`, `archived` |

### Monetización

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `isFree` | Boolean | Es plan gratuito | `false` |
| `price` | Decimal | Precio mensual USD | `19.99` |
| `currency` | String | Moneda | `USD` |

### Especialización

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `specificPlanId` | UUID | FK a TrainingPlan o NutritionPlan | `550e8400-e29b-41d4-a716-446655440101` |

### Metadatos

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `createdAt` | DateTime | Fecha de creación | `2024-03-12T10:30:00Z` |
| `updatedAt` | DateTime | Última modificación | `2024-03-15T14:20:00Z` |

## Relaciones

> [!important] Relaciones Principales
> 
- **[[Persona|Coach]]** - Persona que creó el plan
- **[[Week-DB-Fields|Week]]** - Semanas que componen el plan
- **[[TrainingPlan-DB-Fields|TrainingPlan]]** - Extensión si es entrenamiento
- **[[NutritionPlan-DB-Fields|NutritionPlan]]** - Extensión si es nutrición

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440100",
  "coachId": "550e8400-e29b-41d4-a716-446655440001",
  "planType": "individual",
  "planCategory": "training",
  "title": "Maratón 42k - 12 Semanas",
  "description": "Plan completo para preparar tu primera maratón.",
  "discipline": "Running",
  "durationWeeks": 12,
  "status": "active",
  "isFree": false,
  "price": 19.99,
  "currency": "USD",
  "specificPlanId": "550e8400-e29b-41d4-a716-446655440101",
  "createdAt": "2024-03-12T10:30:00Z",
  "updatedAt": "2024-03-15T14:20:00Z"
}
```

## Jerarquía

```
Plan (Core)
├── Week (N)
│   └── Day (N)
│       └── Block (N)
│           ├── TrainingBlockActivity → TrainingActivity
│           └── NutritionBlockActivity → NutritionActivity
│
├── TrainingPlan (1) [si planCategory = training]
│
└── NutritionPlan (1) [si planCategory = nutrition]
```

---

*Última actualización: 2026-03-15*
