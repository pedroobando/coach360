---
title: NutritionPlan - Extensión de Plan
description: Extensión específica para planes de nutrición
tags: [coachrun, database, nutrition-plan, entity, extension]
date: 2024-03-15
---

# NutritionPlan (Extensión)

> [!info] Extensión de Plan
> Contiene campos específicos para planes de nutrición y alimentación.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655441101` |
| `planId` | UUID | FK al Plan core | `550e8400-e29b-41d4-a716-446655441100` |

### Objetivos Nutricionales

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `targetCalories` | Integer | Calorías diarias objetivo | `1500`, `2400` |
| `proteinPercentage` | Integer | % de proteínas | `35` |
| `carbsPercentage` | Integer | % de carbohidratos | `35` |
| `fatsPercentage` | Integer | % de grasas | `30` |

### Estado

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `isActive` | Boolean | Plan activo | `true` |

## Validación

> [!warning] Restricción
> La suma de porcentajes debe ser 100%:
> `proteinPercentage + carbsPercentage + fatsPercentage = 100`

## Relaciones

> [!important] Relaciones
> 
- **[[Plan-DB-Fields|Plan]]** - Plan base al que extiende
- **[[NutritionActivity-DB-Fields|NutritionActivity]]** - Catálogo de alimentos

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441101",
  "planId": "550e8400-e29b-41d4-a716-446655441100",
  "targetCalories": 1500,
  "proteinPercentage": 35,
  "carbsPercentage": 35,
  "fatsPercentage": 30,
  "isActive": true
}
```

## Distribución de Macros

**Ejemplo - Pérdida de grasa:**
- Calorías: 1,500 kcal
- Proteínas: 35% (131g, 525 kcal)
- Carbohidratos: 35% (131g, 525 kcal)
- Grasas: 30% (50g, 450 kcal)

**Ejemplo - Mantenimiento:**
- Calorías: 2,400 kcal
- Proteínas: 25% (150g, 600 kcal)
- Carbohidratos: 50% (300g, 1,200 kcal)
- Grasas: 25% (67g, 600 kcal)

## Diferencias con TrainingPlan

| Aspecto | TrainingPlan | NutritionPlan |
|---------|--------------|---------------|
| **Campos** | Solo isActive | Macros + calorías |
| **Medición** | Tiempo/distancia | Calorías + gramos |
| **Objetivo** | Rendimiento físico | Composición corporal |

---

*Última actualización: 2024-03-15*
