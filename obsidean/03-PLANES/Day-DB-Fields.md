---
title: Day - Entidad Core
description: Representa un día específico dentro de una semana
tags: [coachrun, database, day, entity, core]
date: 2026-03-15
---

# Day (Entidad Core)

> [!info] Entidad de Día
> Representa un día específico del plan con su configuración de bloques.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440500` |
| `weekId` | UUID | FK a Week | `550e8400-e29b-41d4-a716-446655440400` |

### Secuencia

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `day` | Integer | Número de día secuencial | `1`, `2`, `10`, `84` |

### Configuración

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `isRestDay` | Boolean | Es día de descanso | `false` |
| `notes` | Text | Notas del coach | `Día de series. Mantener ritmo.` |

## Relaciones

> [!important] Relaciones
> 
- **[[Week-DB-Fields|Week]]** - Semana a la que pertenece
- **[[Block-DB-Fields|Block]]** - Bloques de actividades del día

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440500",
  "weekId": "550e8400-e29b-41d4-a716-446655440400",
  "day": 10,
  "isRestDay": false,
  "notes": "Día de series. Mantener ritmo constante."
}
```

## Secuencia de Días

**Plan de 12 semanas (84 días):**
- Semana 1: Days 1, 2, 3, 4, 5, 6, 7
- Semana 2: Days 8, 9, 10, 11, 12, 13, 14
- ...
- Semana 12: Days 78, 79, 80, 81, 82, 83, 84

---

*Última actualización: 2026-03-15*
