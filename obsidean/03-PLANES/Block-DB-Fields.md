---
title: Block - Entidad Core
description: Representa un bloque de actividades dentro de un día
tags: [coachrun, database, block, entity, core]
date: 2024-03-15
---

# Block (Entidad Core)

> [!info] Entidad de Bloque
> Agrupa actividades relacionadas dentro de un día. Puede ser de entrenamiento o nutrición.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440700` |
| `dayId` | UUID | FK a Day | `550e8400-e29b-41d4-a716-446655440500` |

### Contenido

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `name` | String | Nombre del bloque | `Calentamiento`, `Desayuno` |
| `order` | Integer | Orden dentro del día | `1`, `2`, `3` |

### Tipo

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `type` | Enum | Tipo de bloque | Véase tipos abajo |

## Tipos de Bloque

> [!note] Tipos disponibles
> 
| Tipo | Descripción | Uso |
|------|-------------|-----|
| `warmup` | Calentamiento | Entrenamiento |
| `main` | Trabajo principal | Entrenamiento |
| `cooldown` | Vuelta a la calma | Entrenamiento |
| `breakfast` | Desayuno | Nutrición |
| `lunch` | Almuerzo | Nutrición |
| `dinner` | Cena | Nutrición |
| `snack` | Colación | Nutrición |

## Relaciones

> [!important] Relaciones
> 
- **[[Day-DB-Fields|Day]]** - Día al que pertenece
- **[[TrainingBlockActivity-DB-Fields|TrainingBlockActivity]]** - Actividades de entrenamiento
- **[[NutritionBlockActivity-DB-Fields|NutritionBlockActivity]]** - Actividades de nutrición

## Ejemplos JSON

### Bloque de Entrenamiento

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440700",
  "dayId": "550e8400-e29b-41d4-a716-446655440500",
  "name": "Calentamiento",
  "order": 1,
  "type": "warmup"
}
```

### Bloque de Nutrición

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441500",
  "dayId": "550e8400-e29b-41d4-a716-446655441300",
  "name": "Desayuno",
  "order": 1,
  "type": "breakfast"
}
```

## Ejemplo de Día Completo

**Entrenamiento:**
```
Day 10
├── Block "Calentamiento" (warmup) - Orden 1
├── Block "Trabajo Principal" (main) - Orden 2
└── Block "Vuelta a la Calma" (cooldown) - Orden 3
```

**Nutrición:**
```
Day 5
├── Block "Desayuno" (breakfast) - Orden 1
├── Block "Almuerzo" (lunch) - Orden 2
├── Block "Snack" (snack) - Orden 3
└── Block "Cena" (dinner) - Orden 4
```

---

*Última actualización: 2024-03-15*
