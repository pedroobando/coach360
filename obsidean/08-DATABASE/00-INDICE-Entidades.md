---
title: ÍNDICE - Entidades de Base de Datos
description: Lista completa de todas las entidades del sistema CoachRun
tags: [coachrun, database, index, entities]
date: 2024-03-15
---

# ÍNDICE - Entidades de Base de Datos

> [!info] Sistema CoachRun
> Documentación completa de todas las entidades de la base de datos.

---

## 📊 Resumen

**Total de Entidades:** 13

### Categorías:
- **Core (4):** Plan, Week, Day, Block
- **Entrenamiento (3):** TrainingPlan, TrainingActivity, TrainingBlockActivity
- **Nutrición (3):** NutritionPlan, NutritionActivity, NutritionBlockActivity
- **Actores (3):** Coach, CoachSocialNetwork, Atleta

---

## 🎯 Entidades Core (Compartidas)

Entidades base utilizadas tanto por planes de entrenamiento como de nutrición.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[Plan-DB-Fields\|Plan]] | Cabecera base de cualquier plan | **Raíz** |
| [[Week-DB-Fields\|Week]] | Agrupa 7 días | Plan → **Week** |
| [[Day-DB-Fields\|Day]] | Día específico del plan | Week → **Day** |
| [[Block-DB-Fields\|Block]] | Bloque de actividades | Day → **Block** |

---

## 🏃 Entidades de Entrenamiento

Especialización para planes deportivos y físicos.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[TrainingPlan-DB-Fields\|TrainingPlan]] | Extensión de Plan | Plan → **TrainingPlan** |
| [[TrainingActivity-DB-Fields\|TrainingActivity]] | Catálogo de ejercicios | Coach → **TrainingActivity** |
| [[TrainingBlockActivity-DB-Fields\|TrainingBlockActivity]] | Instancia en bloque | Block → **TrainingBlockActivity** → TrainingActivity |

### Flujo de Entrenamiento:
```
Coach crea:
├── TrainingActivity (catálogo)
└── Plan (planCategory = training)
    └── TrainingPlan (extensión)
        └── Week → Day → Block
            └── TrainingBlockActivity
                └── TrainingActivity (del catálogo)
```

---

## 🥗 Entidades de Nutrición

Especialización para planes alimenticios.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[NutritionPlan-DB-Fields\|NutritionPlan]] | Extensión de Plan | Plan → **NutritionPlan** |
| [[NutritionActivity-DB-Fields\|NutritionActivity]] | Catálogo de alimentos | Coach → **NutritionActivity** |
| [[NutritionBlockActivity-DB-Fields\|NutritionBlockActivity]] | Instancia en bloque | Block → **NutritionBlockActivity** → NutritionActivity |

### Flujo de Nutrición:
```
Coach crea:
├── NutritionActivity (catálogo)
└── Plan (planCategory = nutrition)
    └── NutritionPlan (extensión)
        └── Week → Day → Block
            └── NutritionBlockActivity
                └── NutritionActivity (del catálogo)
```

---

## 👥 Entidades de Actores

Usuarios del sistema: coaches y atletas.

| Entidad | Descripción | Relaciones |
|---------|-------------|------------|
| [[Coach-DB-Fields\|Coach]] | Creador de planes | Crea Plan, TrainingActivity, NutritionActivity |
| [[CoachSocialNetwork-DB-Fields\|CoachSocialNetwork]] | Redes sociales del coach | Coach → N redes |
| [[Atleta-DB-Fields\|Atleta]] | Suscriptor de planes | Recibe y ejecuta planes |

---

## 📈 Jerarquía Completa del Sistema

```
SISTEMA COACHRUN
│
├── ACTORES
│   ├── Coach
│   │   ├── CoachSocialNetwork (N)
│   │   ├── TrainingActivity (N) [catálogo]
│   │   └── Plan (N)
│   │       ├── planCategory = "training"
│   │       │   └── TrainingPlan (1)
│   │       │       └── Week (N)
│   │       │           └── Day (N)
│   │       │               └── Block (N)
│   │       │                   └── TrainingBlockActivity (N)
│   │       │                       └── TrainingActivity
│   │       │
│   │       └── planCategory = "nutrition"
│   │           └── NutritionPlan (1)
│   │               └── Week (N)
│   │                   └── Day (N)
│   │                       └── Block (N)
│   │                           └── NutritionBlockActivity (N)
│   │                               └── NutritionActivity
│   │
│   └── Atleta
│       └── Suscripción a Plan (N)
│           ├── TrainingBlockActivity (ejecución)
│           └── NutritionBlockActivity (registro)
│
└── CORE (compartido)
    ├── Plan
    ├── Week
    ├── Day
    └── Block
```

---

## 🗺️ Mapa de Relaciones

### Relaciones 1:N (Uno a Muchos)

| Entidad Padre | Entidad Hijo | Descripción |
|---------------|--------------|-------------|
| Coach | Plan | Un coach crea muchos planes |
| Coach | TrainingActivity | Un coach tiene un catálogo de ejercicios |
| Coach | NutritionActivity | Un coach tiene un catálogo de alimentos |
| Coach | CoachSocialNetwork | Un coach tiene varias redes sociales |
| Plan | Week | Un plan tiene varias semanas |
| Week | Day | Una semana tiene 7 días |
| Day | Block | Un día tiene varios bloques |
| Block | TrainingBlockActivity | Un bloque tiene varias actividades |
| Block | NutritionBlockActivity | Un bloque tiene varios alimentos |

### Relaciones 1:1 (Uno a Uno)

| Entidad A | Entidad B | Descripción |
|-----------|-----------|-------------|
| Plan | TrainingPlan | Extensión específica |
| Plan | NutritionPlan | Extensión específica |

### Relaciones N:1 (Muchos a Uno)

| Entidad Hijo | Entidad Padre | Descripción |
|--------------|---------------|-------------|
| TrainingBlockActivity | TrainingActivity | Muchas instancias usan el mismo ejercicio del catálogo |
| NutritionBlockActivity | NutritionActivity | Muchas instancias usan el mismo alimento del catálogo |

---

## 📋 Resumen por Entidad

### Core (4 entidades)
- **13 campos** en total
- **Plan:** 14 campos
- **Week:** 5 campos
- **Day:** 5 campos
- **Block:** 6 campos

### Entrenamiento (3 entidades)
- **21 campos** en total
- **TrainingPlan:** 3 campos
- **TrainingActivity:** 6 campos
- **TrainingBlockActivity:** 9 campos

### Nutrición (3 entidades)
- **29 campos** en total
- **NutritionPlan:** 7 campos
- **NutritionActivity:** 6 campos
- **NutritionBlockActivity:** 12 campos

### Actores (3 entidades)
- **30 campos** en total
- **Coach:** 14 campos
- **CoachSocialNetwork:** 4 campos
- **Atleta:** 12 campos

**Total: 93 campos en todo el sistema**

---

## 🔗 Navegación por Categoría

### Por Funcionalidad
- **Crear Plan:** [[Plan-DB-Fields]], [[TrainingPlan-DB-Fields]], [[NutritionPlan-DB-Fields]]
- **Definir Semanas:** [[Week-DB-Fields]], [[Day-DB-Fields]]
- **Configurar Contenido:** [[Block-DB-Fields]]
- **Catálogo Coach:** [[TrainingActivity-DB-Fields]], [[NutritionActivity-DB-Fields]]
- **Instancias:** [[TrainingBlockActivity-DB-Fields]], [[NutritionBlockActivity-DB-Fields]]
- **Usuarios:** [[Coach-DB-Fields]], [[Atleta-DB-Fields]], [[CoachSocialNetwork-DB-Fields]]

### Por Rol
- **Coach:** [[Coach-DB-Fields]] → [[Plan-DB-Fields]] → [[TrainingActivity-DB-Fields]]/[[NutritionActivity-DB-Fields]]
- **Atleta:** [[Atleta-DB-Fields]] → Ver planes → Ejecutar [[TrainingBlockActivity-DB-Fields]]/[[NutritionBlockActivity-DB-Fields]]

---

*Última actualización: 2024-03-15*  
*Total de entidades documentadas: 13*
