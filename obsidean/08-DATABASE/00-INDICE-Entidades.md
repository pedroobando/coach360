---
title: ÍNDICE - Entidades de Base de Datos
description: Lista completa de todas las entidades del sistema Coach360
tags: [coach360, database, index, entities]
date: 2026-03-18
---

# ÍNDICE - Entidades de Base de Datos

> [!info] Sistema Coach360 - Marketplace P2P
> Documentación completa de todas las entidades de la base de datos.
> **Modelo unificado: Persona** (no existen Coach ni Atleta como entidades separadas)

---

## 📊 Resumen

**Total de Entidades:** 26

### Categorías:

| Categoría | Entidades | Cantidad |
|-----------|-----------|----------|
| **Autenticación** | users, sessions, accounts, verifications | 4 |
| **Personas** | persons, personCertifications, personSpecializations, personSocialNetworks | 4 |
| **Planes Core** | plans, planSubscriptions, weeks, days, blocks | 5 |
| **Entrenamiento** | trainingPlans, trainingActivities, trainingBlockActivities | 3 |
| **Nutrición** | nutritionPlans, nutritionActivities, nutritionBlockActivities | 3 |
| **Marketplace** | planPurchases, planExecutions, paymentReceipts, reviews | 4 |
| **Pagos** | countries, banks, bankAccounts | 3 |

---

## 🔐 Autenticación (Better Auth)

Entidades del sistema de autenticación.

| Entidad | Descripción | Relaciones |
|---------|-------------|------------|
| [[User-DB-Fields|users]] | Usuario del sistema | 1:N sessions, accounts, persons |
| [[Session-DB-Fields|sessions]] | Sesiones activas | N:1 users |
| [[Account-DB-Fields|accounts]] | Cuentas OAuth/password | N:1 users |
| [[Verification-DB-Fields|verifications]] | Tokens de verificación | Independiente |

---

## 👤 Personas (Marketplace)

**Entidad unificada** - Cualquier Persona puede ser creador y/o consumidor.

| Entidad | Descripción | Relaciones |
|---------|-------------|------------|
| [[Person-DB-Fields|persons]] | **Entidad principal** | 1:1 users, 1:N certificaciones, especializaciones, redes, planes, compras, reviews |
| [[PersonCertification-DB-Fields|personCertifications]] | Certificaciones deportivas | N:1 persons |
| [[PersonSpecialization-DB-Fields|personSpecializations]] | Especialidades por disciplina | N:1 persons |
| [[PersonSocialNetwork-DB-Fields|personSocialNetworks]] | Redes sociales | N:1 persons |

### Flujo de Persona:

```
Person (1) ──┬── CREA ──▶ Plan (N) ──▶ TrainingPlan/NutritionPlan
             │
             ├── COMPRA ──▶ PlanPurchase (N) ──▶ PlanExecution
             │                              └── PaymentReceipt
             │                              └── Review
             │
             └── TIENE ──▶ Certificaciones (N)
                          Especializaciones (N)
                          Redes Sociales (N)
```

---

## 📋 Planes Core

Entidades base para cualquier tipo de plan.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[Plan-DB-Fields|plans]] | Cabecera base de cualquier plan | **Raíz** |
| [[PlanSubscription-DB-Fields|planSubscriptions]] | Suscripciones (DEPRECATED) | Plan → **planSubscriptions** |
| [[Week-DB-Fields|weeks]] | Agrupa 7 días | Plan → **Week** |
| [[Day-DB-Fields|days]] | Día específico del plan | Week → **Day** |
| [[Block-DB-Fields|blocks]] | Bloque de actividades | Day → **Block** |

### Jerarquía de Plan:

```
Plan (1)
├── planCategory: 'training' | 'nutrition'
├── status: 'draft' | 'active' | 'archived'
│
├── TrainingPlan (1:1) ── SI planCategory = 'training'
│   └── Week (N)
│       └── Day (N)
│           └── Block (N)
│               └── TrainingBlockActivity (N)
│
└── NutritionPlan (1:1) ── SI planCategory = 'nutrition'
    └── Week (N)
        └── Day (N)
            └── Block (N)
                └── NutritionBlockActivity (N)
```

---

## 🏃 Entrenamiento

Especialización para planes deportivos y físicos.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[TrainingPlan-DB-Fields|trainingPlans]] | Extensión de Plan | Plan → **TrainingPlan** |
| [[TrainingActivity-DB-Fields|trainingActivities]] | Catálogo de ejercicios | Person → **TrainingActivity** |
| [[TrainingBlockActivity-DB-Fields|trainingBlockActivities]] | Instancia en bloque | Block → **TrainingBlockActivity** → TrainingActivity |

---

## 🥗 Nutrición

Especialización para planes alimenticios.

| Entidad | Descripción | Jerarquía |
|---------|-------------|-----------|
| [[NutritionPlan-DB-Fields|nutritionPlans]] | Extensión de Plan | Plan → **NutritionPlan** |
| [[NutritionActivity-DB-Fields|nutritionActivities]] | Catálogo de alimentos | Person → **NutritionActivity** |
| [[NutritionBlockActivity-DB-Fields|nutritionBlockActivities]] | Instancia en bloque | Block → **NutritionBlockActivity** → NutritionActivity |

---

## 🛒 Marketplace

Entidades para el modelo de compra y calificación.

| Entidad | Descripción | Relaciones |
|---------|-------------|------------|
| [[PlanPurchase-DB-Fields|planPurchases]] | Compra de un plan | N:1 persons, N:1 plans, 1:1 paymentReceipts, 1:N executions, 0:1 reviews |
| [[PlanExecution-DB-Fields|planExecutions]] | Seguimiento de ejecución | N:1 planPurchases |
| [[PaymentReceipt-DB-Fields|paymentReceipts]] | Comprobante de pago | N:1 persons, N:1 plans |
| [[Review-DB-Fields|reviews]] | Calificación 1-5 estrellas | N:1 plans, N:1 persons, N:1 planPurchases |

### Flujo de Compra:

```
Person (comprador)
    │
    └──▶ PlanPurchase
              │
              ├── status: 'pending' | 'verified' | 'rejected'
              │
              ├──▶ PaymentReceipt (si es pago)
              │         └── status: 'pending' | 'verified' | 'rejected'
              │
              ├──▶ PlanExecution
              │         └── status: 'not_started' | 'in_progress' | 'completed' | 'abandoned'
              │
              └──▶ Review (opcional, al finalizar)
                        └── rating: 1-5 estrellas
```

---

## 💳 Pagos

Entidades para gestión de pagos y transferencias.

| Entidad | Descripción | Relaciones |
|---------|-------------|------------|
| [[Country-DB-Fields|countries]] | Países disponibles | 1:N banks |
| [[Bank-DB-Fields|banks]] | Bancos por país | N:1 countries, 1:N bankAccounts |
| [[BankAccount-DB-Fields|bankAccounts]] | Cuentas bancarias | N:1 banks |

---

## 📈 Jerarquía Completa del Sistema

```
SISTEMA COACH360
│
├── AUTENTICACIÓN (Better Auth)
│   ├── users
│   ├── sessions
│   ├── accounts
│   └── verifications
│
├── PERSONAS (Marketplace P2P)
│   └── persons
│       ├── personCertifications (N)
│       ├── personSpecializations (N)
│       ├── personSocialNetworks (N)
│       │
│       ├── CREA ──▶ plans (N)
│       │              ├── trainingPlans (1:1)
│       │              │   └── weeks → days → blocks → trainingBlockActivities
│       │              │
│       │              └── nutritionPlans (1:1)
│       │                  └── weeks → days → blocks → nutritionBlockActivities
│       │
│       └── COMPRA ──▶ planPurchases (N)
│                        ├── paymentReceipts (1:1)
│                        ├── planExecutions (1:N)
│                        └── reviews (0:1)
│
└── PAGOS
    ├── countries
    ├── banks
    └── bankAccounts
```

---

## 🗺️ Mapa de Relaciones

### Relaciones 1:N (Uno a Muchos)

| Entidad Padre | Entidad Hijo | Descripción |
|---------------|--------------|-------------|
| users | persons | Un usuario tiene un perfil de persona |
| users | sessions | Un usuario tiene múltiples sesiones |
| users | accounts | Un usuario tiene múltiples cuentas auth |
| persons | personCertifications | Una persona tiene múltiples certificaciones |
| persons | personSpecializations | Una persona tiene múltiples especializaciones |
| persons | personSocialNetworks | Una persona tiene múltiples redes sociales |
| persons | plans | Una persona crea múltiples planes |
| persons | trainingActivities | Una persona tiene un catálogo de ejercicios |
| persons | nutritionActivities | Una persona tiene un catálogo de alimentos |
| persons | planPurchases | Una persona compra múltiples planes |
| persons | reviews | Una persona califica múltiples planes |
| plans | weeks | Un plan tiene múltiples semanas |
| weeks | days | Una semana tiene 7 días |
| days | blocks | Un día tiene múltiples bloques |
| blocks | trainingBlockActivities | Un bloque tiene múltiples actividades de entrenamiento |
| blocks | nutritionBlockActivities | Un bloque tiene múltiples actividades de nutrición |
| countries | banks | Un país tiene múltiples bancos |
| banks | bankAccounts | Un banco tiene múltiples cuentas |

### Relaciones 1:1 (Uno a Uno)

| Entidad A | Entidad B | Descripción |
|-----------|-----------|-------------|
| users | persons | Un usuario tiene un perfil de persona |
| plans | trainingPlans | Extensión específica para entrenamiento |
| plans | nutritionPlans | Extensión específica para nutrición |
| planPurchases | paymentReceipts | Una compra tiene un comprobante |
| planPurchases | reviews | Una compra puede tener una calificación |

---

## 🔗 Navegación por Categoría

### Por Funcionalidad
- **Autenticación:** [[User-DB-Fields]], [[Session-DB-Fields]], [[Account-DB-Fields]], [[Verification-DB-Fields]]
- **Perfil de Persona:** [[Person-DB-Fields]], [[PersonCertification-DB-Fields]], [[PersonSpecialization-DB-Fields]], [[PersonSocialNetwork-DB-Fields]]
- **Crear Plan:** [[Plan-DB-Fields]], [[TrainingPlan-DB-Fields]], [[NutritionPlan-DB-Fields]]
- **Estructura de Plan:** [[Week-DB-Fields]], [[Day-DB-Fields]], [[Block-DB-Fields]]
- **Catálogos:** [[TrainingActivity-DB-Fields]], [[NutritionActivity-DB-Fields]]
- **Marketplace:** [[PlanPurchase-DB-Fields]], [[PlanExecution-DB-Fields]], [[PaymentReceipt-DB-Fields]], [[Review-DB-Fields]]
- **Pagos:** [[Country-DB-Fields]], [[Bank-DB-Fields]], [[BankAccount-DB-Fields]]

### Por Rol
- **Persona como Creador:** [[Person-DB-Fields]] → [[Plan-DB-Fields]] → [[TrainingActivity-DB-Fields]]/[[NutritionActivity-DB-Fields]]
- **Persona como Consumidor:** [[Person-DB-Fields]] → [[PlanPurchase-DB-Fields]] → [[PlanExecution-DB-Fields]]

---

*Última actualización: 2026-03-18*
*Total de entidades documentadas: 26*
*Modelo: Marketplace P2P - Persona unificada*
