---
title: Week - Entidad Core
description: Representa una semana dentro de un plan
tags: [coachrun, database, week, entity, core]
date: 2026-03-15
---

# Week (Entidad Core)

> [!info] Entidad de Agrupación
> Agrupa los días de entrenamiento o nutrición en semanas de 7 días.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440400` |
| `planId` | UUID | FK al Plan | `550e8400-e29b-41d4-a716-446655440100` |

### Contenido

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `weekNumber` | Integer | Número de semana | `1`, `2`, `3` |
| `description` | Text | Objetivo de la semana | `Fase base aeróbica. Volumen 30km` |

### Metadatos

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `createdAt` | DateTime | Fecha de creación | `2024-03-12T10:30:00Z` |

## Relaciones

> [!important] Relaciones
> 
- **[[Plan-DB-Fields|Plan]]** - Plan al que pertenece
- **[[Day-DB-Fields|Day]]** - Días de la semana (7 días)

## Ejemplo JSON

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440400",
  "planId": "550e8400-e29b-41d4-a716-446655440100",
  "weekNumber": 1,
  "description": "Semana de adaptación. Enfoque en técnica y recuperación activa. Volumen: 25km total.",
  "createdAt": "2024-03-12T10:30:00Z"
}
```

## Secuencia de Semanas

> [!tip] Nota
> Una semana contiene exactamente 7 días (Day 1-7, 8-14, 15-21, etc.)

**Ejemplo - Plan de 2 semanas:**
- Week 1: Days 1-7
- Week 2: Days 8-14

---

*Última actualización: 2026-03-15*
