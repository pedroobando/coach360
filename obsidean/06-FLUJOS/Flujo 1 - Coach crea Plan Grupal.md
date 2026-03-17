---
date: 2026-03-15
tags: [coach360, flujo, creacion, plan-grupal, coach]
fecha-creacion: 2026-03-15
---

# Flujo 1: Coach crea Plan Grupal

> **"Un plan, múltiples atletas, sincronización perfecta."**

---

## 📋 Objetivo

Crear un plan de entrenamiento o nutrición y asignarlo a múltiples [[Persona|personas]] simultáneamente mediante un [[Tipos de Plan - Grupal vs Individual|plan grupal]].

---

## 👤 Actor Principal

[[Persona|Coach]]

---

## 🔄 Paso a Paso

### Paso 1: Acceder a Creación

**Acción:** El coach abre la app

```
Dashboard del Coach
        ↓
Menú: "Planes"
        ↓
Botón: "+ Nuevo Plan"
```

### Paso 2: Seleccionar Tipo

**Opciones disponibles:**
- Plan Grupal (múltiples atletas)
- Plan Individual (un atleta)

**Selección:** "Plan Grupal"

### Paso 3: Seleccionar o Crear Grupo

**Opción A: Grupo Existente**
```
SELECCIONAR GRUPO:
├── Maratón CAF 42k (15 atletas)
├── Maratón CAF 21k (20 atletas)
├── Principiantes 10k (8 atletas)
└── [Crear nuevo grupo]
```

**Opción B: Crear Nuevo Grupo**
```
CREAR GRUPO:
├── Nombre: "Triatlón Sprint 2024"
├── Objetivo: "Sprint Triathlon"
├── Descripción: "Preparación para triatlón sprint..."
└── [Crear grupo]
```

### Paso 4: Configurar Plan

#### 4.1 Información General

```
TÍTULO: "Maratón 42k - Plan 12 Semanas"
DESCRIPCIÓN: "Plan completo para primer maratón..."
DISCIPLINA: Running → 42k
DURACIÓN: 12 semanas
```

#### 4.2 Estructura del Plan

Ver: [[Estructura del Plan]]

```
CONSTRUCTOR SEMANAL:

Semana 1 (Base)
├── DOM: Base - 8km @ 6:30/km
├── LUN: Descanso
├── MAR: Calentamiento → Series 6x800m → Vuelta
├── MIE: Descanso
├── JUE: Base - 6km @ 6:15/km
├── VIE: Descanso/Fortalecimiento
└── SAB: Largo - 12km @ 6:45/km

[Duplicar semana] [Editar siguiente] [Guardar en biblioteca]
```

### Paso 5: Configurar Precio

**Opciones:**

```
PRECIO DEL PLAN:

Toggle: [Gratuito] / [De pago]

Si Gratuito:
├── Duración máx: 2 semanas
├── Atletas máx: 30
└── Limitaciones aplican

Si De pago:
├── Precio: $____ (mín $4.99, máx $49.99)
├── Moneda: USD
└── Suscripción mensual
```

### Paso 6: Revisar y Confirmar

**Resumen del Plan:**

```
REVISIÓN FINAL:

📋 Plan: "Maratón 42k - Plan 12 Semanas"
👥 Grupo: "Maratón CAF 42k" (15 atletas)
🏃 Disciplina: Running (42k)
📅 Duración: 12 semanas
💰 Precio: $19.99/mes (o Gratis)

⚠️ IMPORTANTE:
• Todos los miembros recibirán este plan
• Cambios futuros afectarán a TODOS
• Se enviará notificación push a todos

[Cancelar]        [Enviar a Grupo]
```

### Paso 7: Envío y Activación

**Al confirmar:**

1. Plan se guarda en base de datos
2. Se vincula al grupo seleccionado
3. Notificación push a todos los miembros:
   ```
   "¡Nuevo plan disponible! 
   Carlos te ha asignado: 'Maratón 42k - Plan 12 Semanas'. 
   Ver en calendario →"
   ```
4. Plan aparece en [[Calendario Unificado]] de cada atleta

---

## ✅ Estado Final

| Elemento | Estado |
|----------|--------|
| **Plan creado** | En biblioteca del coach |
| **Plan asignado** | Vinculado a grupo (15 atletas) |
| **Notificaciones** | Enviadas a todos los miembros |
| **Visibilidad** | Todos los atletas ven el plan en calendario |
| **Sincronización** | Activa (cambios afectan a todos) |
| **Estado** | Activo |

---

## 📊 Post-Envío

### Dashboard del Coach

```
PLAN ACTIVO: Maratón 42k - Plan 12 Semanas

Estadísticas:
├── Total miembros: 15
├── Han visto el plan: 15 (100%)
├── Primeras sesiones completadas: 12/15
└── Alertas: 3 atletas sin actividad

Acciones disponibles:
├── [Editar plan] (afecta a todos)
├── [Ver cumplimiento grupal]
├── [Enviar mensaje al grupo]
└── [Ver atletas individuales]
```

### Feed de Actividad

```
📱 Notificaciones del Coach:

14:30 - Juan M. completó primer entrenamiento
14:15 - María G. vio el plan
13:45 - Carlos R. dejó comentario
12:00 - 3 atletas iniciaron sesión hoy
```

---

## 🔄 Flujos Relacionados

- [[Flujo 5 - Coach revisión Diaria]] - Seguimiento del plan enviado
- [[Flujo 2 - Coach crea Plan Individual]] - Crear plan para un solo atleta
- [[Flujo 4 - Coach revisa Semana]] - Análisis semanal del grupo

---

## 💡 Tips para el Coach

### Al Crear Plan Grupal

1. **Sé claro en el título**
   - "Maratón 42k - Plan 12 Semanas" (mejor que "Plan Running")
   - Incluye objetivo y duración

2. **Primera semana sencilla**
   - Evalúa nivel del grupo
   - Ajusta progresión según feedback

3. **Comunica expectativas**
   - Mensaje inicial: "Este plan requiere 4 días/semana"
   - Clarifica disponibilidad del coach

4. **Monitoriza primeros días**
   - Detecta atletas desconectados temprano
   - Interviene antes de que abandonen

---

## 🔗 Navegación

**Anterior:** [[Planes Gratuitos vs Pagos]]  
**Siguiente:** [[Flujo 2 - Coach crea Plan Individual]]  
**Relacionados:** [[Tipos de Plan - Grupal vs Individual]] | [[Estructura del Plan]] | [[Persona]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coach360 #flujo #creacion #plan-grupal #coach*