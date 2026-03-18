---
title: CONTEXTO COMPLETO - Coach360
description: Documentación maestra del contexto de la aplicación Coach360
tags: [coach360, contexto, master, documentacion]
date: 2026-03-18
---

# CONTEXTO COMPLETO - Coach360

> **Coach360** - Marketplace P2P para planes deportivos y de nutrición
> 
> "Cualquiera puede crear, cualquiera puede aprender. El conocimiento deportivo es de todos."

---

## 🎯 Visión General

### Idea Principal

Coach360 es una aplicación web móvil que funciona como **marketplace P2P** donde:

- Las **Personas** crean y monetizan su conocimiento deportivo
- Las **Personas** pueden comprar y seguir planes de otras personas
- **Cualquiera puede ser creador, consumidor, o ambos simultáneamente**
- La plataforma facilita la conexión y cobra comisión

### Modelo de Negocio

| Concepto | Descripción |
|----------|-------------|
| **Modelo** | Marketplace P2P (tipo OnlyFans deportivo) |
| **Producto** | Planes de entrenamiento y nutrición |
| **Moneda** | USD (conversión local para display) |
| **Comisión** | 20% para la plataforma |
| **Precio mínimo para pagos** | $50 USD para creadores |
| **Rango de precios** | $4.99 - $49.99 USD |

### Diferenciadores

1. **Roles Fluidos**: Persona = Creador + Consumidor (no son excluyentes)
2. **Multidisciplina**: Una persona puede tener múltiples planes de diferentes disciplinas
3. **Plan = Producto**: Un plan es simplemente un producto digital en el marketplace
4. **Democratización**: No se requieren certificaciones para crear planes
5. **Calificaciones**: Sistema de estrellas 1-5 para transparencia

---

## 🏗️ Stack Tecnológico

| Capa | Tecnología | Versión |
|------|------------|---------|
| **Framework** | Next.js (App Router) | 16.1.6 |
| **Lenguaje** | TypeScript | 5.x |
| **ORM** | Drizzle ORM | 0.45.1 |
| **Base de datos** | PostgreSQL | - |
| **Autenticación** | Better Auth | 1.5.5 |
| **UI Components** | shadcn/ui | 4.0.8 |
| **Estilos** | Tailwind CSS | 4.x |
| **Almacenamiento** | MinIO (S3-compatible) | - |
| **Estado** | Zustand | 5.0.12 |
| **Iconos** | Lucide React | 0.577.0 |

---

## 📊 Arquitectura de Base de Datos

### Resumen

**Total de Entidades:** 26

### Diagrama ER Simplificado

```
┌─────────────────────────────────────────────────────────────────┐
│                        AUTENTICACIÓN                             │
│  users ──┬── sessions ──┬── accounts                            │
│          │              └── verifications                       │
└─────────────────────────────────────────────────────────────────┘
                               │
                               │ 1:1
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                          PERSONAS                                │
│  persons ──┬── personCertifications                             │
│             ├── personSpecializations                            │
│             └── personSocialNetworks                             │
└─────────────────────────────────────────────────────────────────┘
                               │
               ┌───────────────┼───────────────┐
               │               │               │
               ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│    PLANES       │ │   MARKETPLACE   │ │     PAGOS       │
│                 │ │                 │ │                 │
│ plans           │ │ planPurchases   │ │ countries       │
│ ├─ weeks        │ │ planExecutions  │ │ banks           │
│ │  ├─ days      │ │ paymentReceipts │ │ bankAccounts    │
│ │  │  ├─ blocks │ │ reviews         │ │                 │
│ │  │  │         │ │                 │ │                 │
│ ├─ trainingPlans│ │                 │ │                 │
│ └─ nutritionPlans│ │                 │ │                 │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

---

## 🗂️ Categorías de Entidades

### 1. Autenticación (Better Auth)

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `users` | Usuario del sistema | id, name, email, emailVerified, image, role |
| `sessions` | Sesiones activas | id, token, expiresAt, userId |
| `accounts` | Cuentas OAuth/password | id, providerId, accountId, userId |
| `verifications` | Tokens de verificación | id, identifier, value, expiresAt |

### 2. Personas (Marketplace)

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `persons` | **Entidad unificada** | id, userId, fullName, phone, dateOfBirth, bio, avatarUrl, city, country, totalPlansCreated, totalPlansSold, averageRating |
| `personCertifications` | Certificaciones deportivas | id, personId, name, issuer, dateObtained, expirationDate, documentUrl, isVerified |
| `personSpecializations` | Especialidades por disciplina | id, personId, discipline, level, yearsExperience |
| `personSocialNetworks` | Redes sociales | id, personId, socialNetworkName, type, socialNetworkUrl |

### 3. Planes Core

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `plans` | Cabecera de cualquier plan | id, creatorId, planCategory, title, description, discipline, durationWeeks, status, isFree, price, currency |
| `planSubscriptions` | Suscripciones (DEPRECATED) | id, subscriberId, planId, status, startDate, endDate, pricePaid, autoRenew |
| `weeks` | Semanas del plan | id, planId, weekNumber |
| `days` | Días del plan | id, weekId, dayOfWeek |
| `blocks` | Bloques de actividades | id, dayId, blockType, order |

### 4. Entrenamiento

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `trainingPlans` | Extensión de Plan | id, planId, objective, intensityLevel |
| `trainingActivities` | Catálogo de ejercicios | id, personId, name, description, unit |
| `trainingBlockActivities` | Instancia en bloque | id, blockId, trainingActivityId, quantity, notes |

### 5. Nutrición

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `nutritionPlans` | Extensión de Plan | id, planId, objective, dailyCalories, macros |
| `nutritionActivities` | Catálogo de alimentos | id, personId, name, description, servingSize, unit |
| `nutritionBlockActivities` | Instancia en bloque | id, blockId, nutritionActivityId, quantity, macros |

### 6. Marketplace

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `planPurchases` | Compras de planes | id, purchaserId, planId, pricePaid, currency, status, paymentReceiptId |
| `planExecutions` | Seguimiento de planes | id, purchaseId, status, startDate, targetEndDate, completedAt |
| `paymentReceipts` | Comprobantes de pago | id, userId, planId, amount, receiptImageUrl, referenceNumber, status |
| `reviews` | Calificaciones | id, planId, reviewerId, purchaseId, rating, comment, isVisible |

### 7. Pagos

| Entidad | Descripción | Campos Clave |
|---------|-------------|--------------|
| `countries` | Países | id, code, name, currency, currencySymbol, phoneCode |
| `banks` | Bancos por país | id, countryId, name, code, swiftCode |
| `bankAccounts` | Cuentas bancarias | id, bankId, accountNumber, accountType, accountHolder, holderId |

---

## 🔄 Relaciones Principales

### Persona → Planes (Creador)

```
Person (1) ──creates──▶ Plan (N)
                    ├── TrainingPlan (1:1)
                    └── NutritionPlan (1:1)
```

### Persona → Planes (Consumidor)

```
Person (1) ──purchases──▶ PlanPurchase (N) ──▶ Plan (1)
                          │
                          ├── PlanExecution (1:1)
                          ├── PaymentReceipt (1:1)
                          └── Review (0:1)
```

### Plan → Estructura

```
Plan (1) ──has──▶ Week (N) ──has──▶ Day (N) ──has──▶ Block (N)
                                                    │
                                                    ├── TrainingBlockActivity (N)
                                                    └── NutritionBlockActivity (N)
```

---

## 📐 Enums del Sistema

### Categorías de Plan

| Enum | Valores | Descripción |
|------|---------|-------------|
| `planCategory` | `training`, `nutrition` | Entrenamiento o Nutrición |
| `planStatus` | `draft`, `active`, `archived` | Estado del plan |

### Tipos de Bloque

| Enum | Valores | Uso |
|------|---------|-----|
| `blockType` | `warmup`, `main`, `cooldown` | Entrenamiento |
| `blockType` | `breakfast`, `lunch`, `dinner`, `snack` | Nutrición |

### Unidades de Medida

| Enum | Valores |
|------|---------|
| `trainingUnit` | `meters`, `minutes`, `km`, `repetitions`, `series` |
| `nutritionUnit` | `grams`, `ml`, `units`, `cups`, `spoons` |

### Marketplace

| Enum | Valores | Descripción |
|------|---------|-------------|
| `purchaseStatus` | `pending`, `verified`, `rejected` | Estado de compra |
| `executionStatus` | `not_started`, `in_progress`, `completed`, `abandoned` | Estado de ejecución |
| `receiptStatus` | `pending`, `verified`, `rejected` | Estado de comprobante |

### Otros

| Enum | Valores |
|------|---------|
| `socialNetworkType` | `instagram`, `facebook`, `youtube`, `twitter`, `website`, `tiktok`, `linkedin`, `other` |
| `verificationStatus` | `verified`, `pending`, `unverified` |
| `expertiseLevel` | `beginner`, `intermediate`, `advanced`, `expert` |
| `accountType` | `ahorros`, `corriente` |

---

## 🛤️ Flujos Principales

### Flujo 1: Persona crea Plan

```
Person → Crea Plan → Define estructura (Weeks/Days/Blocks)
       → Agrega actividades (Training/Nutrition)
       → Configura precio (gratis o pago)
       → Publica (status: active)
```

### Flujo 2: Persona compra Plan

```
Person → Encuentra Plan → Ve detalles
       → Si es pago: Sube comprobante → Admin verifica
       → Compra creada (planPurchases)
       → Ejecución iniciada (planExecutions)
```

### Flujo 3: Persona ejecuta Plan

```
Person → Ve su Plan comprado → Marca actividades completadas
       → Sistema registra progreso
       → Al finalizar: Puede calificar (reviews)
```

---

## 🎨 Convenciones del Proyecto

### Nomenclatura

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes | PascalCase | `TrainingPlan.tsx` |
| Funciones/Variables | camelCase | `getWorkoutById` |
| Constantes globales | UPPER_SNAKE_CASE | `MAX_PRICE` |
| Archivos no-componentes | kebab-case | `api-utils.ts` |
| Tablas BD | camelCase (plural) | `persons`, `planPurchases` |

### Estructura de Carpetas

```
src/
├── app/                    # Next.js App Router
├── components/             # Componentes reutilizables
│   ├── ui/                 # shadcn/ui (NO modificar)
│   └── custom/             # Componentes del proyecto
├── lib/                    # Utilidades y helpers
├── db/                     # Drizzle ORM
│   └── schema/             # Definiciones de tablas
├── types/                  # Tipos TypeScript
├── hooks/                  # Custom React hooks
├── actions/                # Server Actions
└── utils/                  # Utilidades generales
```

---

## 🔗 Navegación Relacionada

- [[ÍNDICE - Coach360]] - Índice principal
- [[00 - Idea Principal y Concepto]] - Visión del producto
- [[Persona]] - Entidad unificada
- [[Estructura del Plan]] - Jerarquía de planes

---

*Fecha de creación: 2026-03-18*
*Última actualización: 2026-03-18*
*Versión: 2.0 - Modelo Marketplace P2P*
