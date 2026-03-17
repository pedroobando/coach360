---
title: NutritionActivity - Catálogo del Coach
description: Alimentos y comidas reutilizables creadas por el coach
tags: [coach360, database, nutrition-activity, entity, catalog]
date: 2026-03-15
---

# NutritionActivity (Catálogo)

> [!info] Catálogo Maestro
> Alimentos y comidas creadas por el coach/nutricionista para reutilizar en múltiples planes.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655441400` |
| `coachId` | UUID | FK al Coach creador | `550e8400-e29b-41d4-a716-446655440001` |

### Contenido

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `name` | String | Nombre del alimento | `Pechuga de pollo`, `Avena` |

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
- **[[NutritionBlockActivity-DB-Fields|NutritionBlockActivity]]** - Instancias en planes

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441400",
  "coachId": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Pechuga de pollo",
  "isActive": true,
  "createdAt": "2024-03-12T10:30:00Z",
  "updatedAt": "2024-03-12T10:30:00Z"
}
```

## Ejemplos de Alimentos

```json
[
  { "name": "Avena cocida" },
  { "name": "Claras de huevo" },
  { "name": "Pechuga de pollo" },
  { "name": "Brócoli al vapor" },
  { "name": "Arroz integral" },
  { "name": "Yogur griego 0%" },
  { "name": "Salmón" },
  { "name": "Quinoa" },
  { "name": "Manzana" },
  { "name": "Plátano" }
]
```

## Diferencias con TrainingActivity

| Aspecto | TrainingActivity | NutritionActivity |
|---------|------------------|-------------------|
| **Contenido** | Ejercicios físicos | Alimentos |
| **Campos** | 6 campos | 6 campos |
| **Unidades** | metros, min, km, reps | gramos, ml, unidades |

---

*Última actualización: 2026-03-15*
