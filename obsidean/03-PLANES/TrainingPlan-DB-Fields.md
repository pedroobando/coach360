---
title: TrainingPlan - Extensión de Plan
description: Extensión específica para planes de entrenamiento
tags: [coachrun, database, training-plan, entity, extension]
date: 2026-03-15
---

# TrainingPlan (Extensión)

> [!info] Extensión de Plan
> Contiene campos específicos para planes de entrenamiento deportivo.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440101` |
| `planId` | UUID | FK al Plan core | `550e8400-e29b-41d4-a716-446655440100` |

### Estado

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `isActive` | Boolean | Plan activo | `true` |

## Relaciones

> [!important] Relaciones
> 
- **[[Plan-DB-Fields|Plan]]** - Plan base al que extiende
- **[[TrainingActivity-DB-Fields|TrainingActivity]]** - Catálogo de actividades del coach

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440101",
  "planId": "550e8400-e29b-41d4-a716-446655440100",
  "isActive": true
}
```

## Flujo de Creación

> [!example] Proceso
> 1. Se crea Plan (core) con `planCategory = "training"`
> 2. Se crea TrainingPlan (extensión)
> 3. Se vinculan mediante `plan.specificPlanId = trainingPlan.id`
> 4. Se crean Weeks → Days → Blocks → TrainingBlockActivities

## Diferencias con NutritionPlan

| Aspecto | TrainingPlan | NutritionPlan |
|---------|--------------|---------------|
| **Disciplina** | Definida en Plan.discipline | No aplica |
| **Actividades** | Ejercicios físicos | Alimentos |
| **Unidades** | metros, minutos, km, reps | gramos, ml, unidades |
| **Campos** | Mínimo (solo isActive) | Macros, calorías objetivo |

---

*Última actualización: 2026-03-15*
