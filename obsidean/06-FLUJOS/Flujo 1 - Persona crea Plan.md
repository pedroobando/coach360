---
title: Flujo 1 - Persona crea Plan
description: Flujo para crear y vender planes en el marketplace P2P
tags: [coach360, flujo, creacion, plan, persona, creador]
date: 2026-03-18
---

# Flujo 1 - Persona crea Plan

> **Producto Digital** - Un plan es un producto que se vende en el marketplace

---

## 🎯 Objetivo

Crear un plan de entrenamiento o nutrición y ponerlo a la venta en el marketplace.

---

## 👤 Actor Principal

**Persona** (en rol de Creador)

---

## 📋 Precondiciones

1. La Persona tiene cuenta activa
2. La Persona ha completado su perfil
3. La Persona tiene al menos una especialización registrada

---

## 🔄 Flujo Principal

### Paso 1: Iniciar Creación

```
Persona → Click "Crear Plan" → Sistema muestra formulario
```

**Campos obligatorios:**
- Título del plan
- Categoría: Entrenamiento o Nutrición
- Disciplina (ej: Running, Crossfit, Nutrición Deportiva)
- Duración en semanas
- Descripción

### Paso 2: Configurar Precio

```
Persona → Define precio → Sistema valida
```

**Opciones:**
- **Gratis**: Sin costo (máximo 2 semanas)
- **Pago**: Precio entre $4.99 y $49.99 USD

### Paso 3: Estructurar Plan

```
Persona → Crea estructura → Semanas → Días → Bloques
```

**Para Entrenamiento:**
- Bloques: Calentamiento, Trabajo Principal, Vuelta a la Calma
- Actividades: Ejercicios del catálogo

**Para Nutrición:**
- Bloques: Desayuno, Almuerzo, Cena, Colación
- Actividades: Alimentos del catálogo

### Paso 4: Publicar

```
Persona → Click "Publicar" → Sistema cambia status a "active"
```

**Estados del Plan:**
- `draft`: Borrador (editable)
- `active`: Activo (visible en marketplace)
- `archived`: Archivado (no visible)

---

## 💰 Modelo de Monetización

| Precio | Comisión App | Persona Recibe |
|--------|--------------|----------------|
| Gratis | $0 | $0 |
| $4.99 | $1.00 (20%) | $3.99 |
| $19.99 | $4.00 (20%) | $15.99 |
| $49.99 | $10.00 (20%) | $39.99 |

---

## ✅ Postcondiciones

1. Plan creado con status `draft` o `active`
2. Plan visible en el perfil de la Persona
3. Si es pago, Persona puede recibir pagos
4. Plan aparece en búsquedas del marketplace

---

## 🔗 Relaciones

- [[Persona]] - Creador del plan
- [[Plan-DB-Fields]] - Estructura del plan
- [[Estructura del Plan]] - Semanas, días, bloques

---

## 📊 Métricas

- Tiempo promedio de creación: 15-30 minutos
- Tasa de publicación: 70% de borradores se publican
- Planes activos por Persona: promedio 3

---

*Última actualización: 2026-03-18*
*Tags: #coach360 #flujo #creacion #plan #persona #creador*
