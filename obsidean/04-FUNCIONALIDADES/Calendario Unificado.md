---
title: Calendario Unificado
description: Vista principal donde los compradores ven todos sus planes
tags: [coach360, funcionalidades, calendario, unificado, vista]
date: 2026-03-18
---

# Calendario Unificado

> **"Un solo lugar para todos tus planes. Tu semana deportiva, visualizada."**

---

## 📋 Definición

El **Calendario Unificado** es la vista principal donde los compradores pueden ver **todos sus planes** de diferentes creadores y disciplinas en un solo lugar.

Es la solución al problema de la multidisciplina: un comprador puede tener running + gimnasio + nutrición, y todo aparece organizado.

---

## 🎯 Propósito

### Problema que Resuelve

| Sin Calendario Unificado | Con Calendario Unificado |
|-------------------------|--------------------------|
| Múltiples apps (Strava, MyFitnessPal, etc.) | Una sola app |
| Plans dispersos en WhatsApp, papel, etc. | Todo centralizado |
| Difícil ver conflictos o huecos | Vista clara semanal |
| Fácil olvidar una sesión | Recordatorios integrados |

### Multidisciplina Real

- **Creador Running:** Plan de maratón
- **Creador Gimnasio:** Fortalecimiento
- **Creador Nutrición:** Plan alimenticio

**Resultado:** Todo en una sola vista semanal.

---

## 📅 Estructura de la Semana

### Días de la Semana

```
SEMANA: Domingo a Sábado

DOMINGO → LUNES → MARTES → MIÉRCOLES → JUEVES → VIERNES → SÁBADO
```

**Nota importante:** La semana empieza en **Domingo** (no Lunes).

---

## 📱 Vistas del Calendario

### Vista Semanal (Default)

```
MARZO 2024 - SEMANA 4

DOM 10    LUN 11    MAR 12    MIE 13    JUE 14    VIE 15    SAB 16
🏃✅      🏃✅      🏃⏳      😴       🏃⏳      🏋️⏳      🏃⏳
🥗✅      🥗✅      🥗⏳      🥗⏳      🥗⏳      🥗⏳      🥗⏳
                   🏋️⏳

LEYENDA:
✅ = Completado
⏳ = Pendiente
😴 = Descanso
★ = Día actual
```

### Vista Diaria (Detalle)

```
MARTES 12 DE MARZO
Semana 4 - Día 3

🏃 RUNNING (Creador Carlos)
Plan: Maratón 42k
Categoría: Entrenamiento
06:00 AM - Series 800m
Bloques: Calentamiento → Trabajo
Estado: Pendiente
[START] [VER DETALLE]

🏋️ MUSCULACIÓN (Creadora Ana)
Plan: Fortalecimiento Piernas
Categoría: Entrenamiento
07:00 PM - Piernas
Bloques: Calentamiento → Trabajo
Estado: Pendiente
[START] [VER DETALLE]

🥗 NUTRICIÓN (Creador Luis)
Plan: Mantenimiento Maratón
Categoría: Nutrición
Todo el día
Check: Desayuno ☐ Almuerzo ☐ Cena ☐ Snack ☐
[VER MENÚ] [CHECK COMIDAS]
```

---

## 🏷️ Identificadores Visuales

### Por Disciplina

| Emoji | Disciplina | Color |
|-------|------------|-------|
| 🏃 | Running | Verde |
| 🏊 | Natación | Azul |
| 🚴 | Ciclismo | Naranja |
| 🏋️ | Musculación | Rojo |
| 🥊 | Crossfit | Negro |
| 🧘 | Yoga | Morado |
| 🥗 | Nutrición | Amarillo |
| ⚡ | Funcional | Gris |

### Por Estado

| Indicador | Significado |
|-----------|-------------|
| ✅ | Completado |
| ⏳ | Pendiente |
| ❌ | Saltado |
| 🔄 | En progreso |
| 😴 | Descanso |

### Por Tipo de Plan

| "Entrenamiento" | Plan de Entrenamiento |

---

## 📊 Información por Día

```
MARTES 12 DE MARZO

RESUMEN DEL DÍA:
- 3 planes activos
- 0 completados
- 3 pendientes
- 0 descansos

PLANES:

1. 🏃 RUNNING (Entrenamiento)
   Creador: Carlos M.
   Horario: 06:00 AM
   Estado: Pendiente
   [Iniciar]

2. 🏋️ MUSCULACIÓN (Entrenamiento)
   Creadora: Ana P.
   Horario: 07:00 PM
   Estado: Pendiente
   [Iniciar]

3. 🥗 NUTRICIÓN (Nutrición)
   Creador: Luis R.
   Horario: Todo el día
   Estado: 0/4 comidas
   [Ver menú]
```

---

## 🔄 Navegación

- Semana anterior / Siguiente
- Botón "Hoy" (volver al día actual)
- Selector de fecha específica

---

## 💡 Ejemplos de Uso

### Caso 1: María (3 Coaches)

**Planes activos:**
- 🏃 Running - Coach Carlos (Maratón 42k)
- 🏋️ Musculación - Coach Ana (Fortalecimiento)
- 🥗 Nutrición - Nutri Luis (Mantenimiento)

**Vista Martes:**
```
06:00 AM - Running (Series 800m)
07:00 PM - Musculación (Piernas)
Todo día - Nutrición (Check comidas)
```

**Responsabilidad:** María decide el orden y prioridad.

### Caso 2: Elite (5 Coaches)

**Vista Martes:**
```
05:00 AM - Natación
07:00 AM - Running
03:00 PM - Musculación
06:00 PM - Ciclismo
Todo día - Nutrición
```

---

## 🚨 Restricciones

### No Muestra
- Planes de otros usuarios
- Planes cancelados
- Planes archivados

### Sí Muestra
- Planes activos (gratuitos y pagos)
- Planes futuros
- Historial reciente (últimas 4 semanas)

### Horarios
- Los planes no tienen horario fijo obligatorio
- El comprador elige cuándo ejecutar cada plan

---

## 🔗 Navegación

**Anterior:** [[Cronómetro Nativo]]  
**Siguiente:** [[Sistema de Calificaciones]]  
**Relacionados:** [[Persona]] | [[Estructura del Plan]]

---

*Última actualización: 2026-03-18*
*Tags: #coach360 #funcionalidades #calendario #unificado*