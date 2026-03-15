---
title: TrainingBlockActivity - Instancia en Plan
description: Instancia específica de una actividad dentro de un bloque de entrenamiento
tags: [coachrun, database, training-block-activity, entity, instance]
date: 2024-03-15
---

# TrainingBlockActivity (Instancia)

> [!info] Instancia Específica
> Representa el uso de una actividad del catálogo en un bloque específico del plan con su configuración particular.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655440430` |
| `blockId` | UUID | FK al Block | `550e8400-e29b-41d4-a716-446655440411` |
| `trainingActivityId` | UUID | FK a TrainingActivity | `550e8400-e29b-41d4-a716-446655440600` |

### Configuración

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `description` | Text | Notas/instrucciones específicas | `Mantener ritmo 5:00/km` |
| `order` | Integer | Orden dentro del bloque | `1`, `2` |

### Medición

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `unit` | Enum | Unidad de medida | `metros`, `minutos`, `km`, `repeticiones`, `series` |
| `quantity` | Decimal | Cantidad | `800`, `10`, `5` |
| `loops` | Integer | Veces que se repite | `6` (default: `1`) |

## Relaciones

> [!important] Relaciones
> 
- **[[Block-DB-Fields|Block]]** - Bloque al que pertenece
- **[[TrainingActivity-DB-Fields|TrainingActivity]]** - Actividad del catálogo

## Ejemplos JSON

### Series 800m

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440430",
  "blockId": "550e8400-e29b-41d4-a716-446655440411",
  "trainingActivityId": "550e8400-e29b-41d4-a716-446655440600",
  "description": "Mantener ritmo 5:00/km. Recuperación 90seg trote suave",
  "order": 1,
  "unit": "metros",
  "quantity": 800,
  "loops": 6
}
```

### Trote de calentamiento

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440420",
  "blockId": "550e8400-e29b-41d4-a716-446655440410",
  "trainingActivityId": "550e8400-e29b-41d4-a716-446655440601",
  "description": "Ritmo muy suave, conversacional",
  "order": 1,
  "unit": "minutos",
  "quantity": 10,
  "loops": 1
}
```

### Descanso entre series

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440421",
  "blockId": "550e8400-e29b-41d4-a716-446655440411",
  "trainingActivityId": "550e8400-e29b-41d4-a716-446655440602",
  "description": "Trote suave o caminata activa",
  "order": 2,
  "unit": "minutos",
  "quantity": 2,
  "loops": 5
}
```

## Unidades Disponibles

| Unidad | Uso | Ejemplo |
|--------|-----|---------|
| `metros` | Distancia corta | Series de 800m |
| `km` | Distancia larga | Trote 5km |
| `minutos` | Tiempo | Calentamiento 10min |
| `repeticiones` | Ejercicios | 15 repeticiones |
| `series` | Agrupaciones | 4 series |

---

*Última actualización: 2024-03-15*
