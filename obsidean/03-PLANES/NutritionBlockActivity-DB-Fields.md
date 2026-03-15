---
title: NutritionBlockActivity - Instancia en Plan
description: Instancia específica de un alimento dentro de un bloque de nutrición
tags: [coachrun, database, nutrition-block-activity, entity, instance]
date: 2024-03-15
---

# NutritionBlockActivity (Instancia)

> [!info] Instancia Específica
> Representa el uso de un alimento del catálogo en una comida específica con su configuración particular y valores nutricionales.

## Campos

### Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único | `550e8400-e29b-41d4-a716-446655441600` |
| `blockId` | UUID | FK al Block | `550e8400-e29b-41d4-a716-446655441500` |
| `nutritionActivityId` | UUID | FK a NutritionActivity | `550e8400-e29b-41d4-a716-446655441400` |

### Configuración

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `description` | Text | Notas/preparación | `A la plancha con limón` |
| `order` | Integer | Orden en la comida | `1`, `2`, `3` |

### Medición

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `unit` | Enum | Unidad de medida | `gramos`, `ml`, `unidades`, `tazas`, `cdas` |
| `quantity` | Decimal | Cantidad | `200`, `1`, `150` |

### Valores Nutricionales

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `calories` | Integer | Calorías totales | `330` |
| `proteins` | Decimal | Proteínas en gramos | `62` |
| `carbs` | Decimal | Carbohidratos en gramos | `0` |
| `fats` | Decimal | Grasas en gramos | `7` |

## Relaciones

> [!important] Relaciones
> 
- **[[Block-DB-Fields|Block]]** - Bloque (comida) al que pertenece
- **[[NutritionActivity-DB-Fields|NutritionActivity]]** - Alimento del catálogo

## Ejemplos JSON

### Pechuga de pollo

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441600",
  "blockId": "550e8400-e29b-41d4-a716-446655441500",
  "nutritionActivityId": "550e8400-e29b-41d4-a716-446655441400",
  "description": "A la plancha con limón y especias",
  "order": 1,
  "unit": "gramos",
  "quantity": 200,
  "calories": 330,
  "proteins": 62,
  "carbs": 0,
  "fats": 7
}
```

### Avena cocida

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441601",
  "blockId": "550e8400-e29b-41d4-a716-446655441500",
  "nutritionActivityId": "550e8400-e29b-41d4-a716-446655441401",
  "description": "Con canela y rodajas de manzana",
  "order": 1,
  "unit": "gramos",
  "quantity": 60,
  "calories": 228,
  "proteins": 8,
  "carbs": 40,
  "fats": 4
}
```

### Yogur griego

```json
{
  "id": "550e8400-e29b-41d4-a716-446655441602",
  "blockId": "550e8400-e29b-41d4-a716-446655441502",
  "nutritionActivityId": "550e8400-e29b-41d4-a716-446655441405",
  "description": "Sin azúcar añadida",
  "order": 1,
  "unit": "gramos",
  "quantity": 150,
  "calories": 90,
  "proteins": 15,
  "carbs": 6,
  "fats": 0
}
```

## Unidades Disponibles

| Unidad | Uso | Ejemplo |
|--------|-----|---------|
| `gramos` | Alimentos sólidos | 200g pechuga |
| `ml` | Líquidos | 250ml leche |
| `unidades` | Alimentos enteros | 2 huevos |
| `tazas` | Volumen aproximado | 1 taza arroz |
| `cdas` | Cucharadas | 2 cdas aceite |

## Cálculo de Macros por Bloque

```
Bloque "Almuerzo"
├── Actividad 1: 330 kcal | P: 62g | C: 0g | G: 7g
├── Actividad 2: 130 kcal | P: 3g | C: 28g | G: 1g
└── Actividad 3: 51 kcal | P: 4g | C: 10g | G: 0g

TOTAL: 511 kcal | P: 69g | C: 38g | G: 8g
```

## Diferencias con TrainingBlockActivity

| Aspecto | TrainingBlockActivity | NutritionBlockActivity |
|---------|----------------------|------------------------|
| **Campos** | 9 campos | 12 campos |
| **Unidades** | metros, min, km | gramos, ml, unidades |
| **Datos específicos** | loops (repeticiones) | Macros (P/C/G) + calorías |
| **Medición** | Rendimiento físico | Valor nutricional |

---

*Última actualización: 2024-03-15*
