---
title: Flujo 3 - Persona ejecuta Plan
description: Flujo para comprar y ejecutar un plan en el marketplace P2P
tags: [coach360, flujo, ejecucion, persona, consumidor, cronometro]
date: 2026-03-18
---

# Flujo 3: Persona ejecuta Plan

> **"Compra, ejecuta, evoluciona. Tu camino hacia tus metas."**

---

## 📋 Objetivo

La [[Persona]] compra un plan en el marketplace y lo ejecuta siguiendo las sesiones programadas.

---

## 👤 Actor Principal

[[Persona]] (como **Consumidor**)

---

## 🔄 Paso a Paso

### Paso 1: Explorar Marketplace

**Acción:** La Persona abre la app y navega al marketplace

```
MARKETPLACE
        ↓
Categorías:
├── Entrenamiento
│   ├── Running
│   ├── CrossFit
│   ├── Yoga
│   └── ...
└── Nutrición

Explorar → Ver planes destacados
```

### Paso 2: Seleccionar Plan

```
PLAN DESTACADO:

📋: "Maratón 42k - Plan 12 Semanas"
👤: Por Carlos Rodríguez
⭐: 4.7 (28 reseñas)
💰: $19.99
📅: 12 semanas

[Ver Detalles] [Comprar Ahora]
```

### Paso 3: Ver Detalles del Plan

```
DETALLES DEL PLAN:

📋 Título: "Maratón 42k - Plan 12 Semanas"
👤 Creador: Carlos Rodríguez
⭐ Calificación: 4.7/5 (28 reseñas)

📝 Descripción:
"Plan completo para tu primer maratón. 
Incluye progresión gradual, series de velocidad 
y planes de nutrición complementarios."

🏃 Disciplina: Running
📅 Duración: 12 semanas
⏱️ Tiempo/día: 45-90 min
📊 Nivel: Intermedio

📋 Estructura:
├── Semana 1-4: Base aeróbica
├── Semana 5-8: Aumento de volumen
├── Semana 9-11: Trabajo específico
└── Semana 12: Taper

💰 Precio: $19.99 USD
🔓 Incluye:
├── Calendario de 12 semanas
├── Sesiones detalladas
├── Notas del creador
└── Acceso a comunidad

RESEÑAS:
⭐⭐⭐⭐⭐ "Perfecto para mi primer maratón"
⭐⭐⭐⭐ "Buen plan, ajusté algunos ritmos"
...
```

### Paso 4: Comprar Plan

**Opción A: Plan Gratuito**

```
COMPRAR PLAN GRATUITO

Este plan es gratis. Al confirmar:
├── Se agregará a "Mis Planes Comprados"
├── Tendrás acceso inmediato
└── Podrás ejecutarlo cuando quieras

[Confirmar] [Cancelar]
```

**Opción B: Plan de Pago**

```
COMPRAR PLAN

Precio: $19.99 USD

Instrucciones de pago:
1. Realiza una transferencia a:
   Banco: Banco Provincial
   Cuenta: 0102-3456-7890-1234-5678
   Titular: Carlos Rodríguez
   RIF: V-12345678

2. Toma foto del comprobante
3. Sube el comprobante aquí

[Siguiente]
```

### Paso 5: Subir Comprobante (Planes de Pago)

```
SUBIR COMPROBANTE

📸 Foto del comprobante:
[Tomar foto] [Seleccionar de galería]

📝 Número de referencia:
[________________]

📅 Fecha del depósito:
[__/__/____]

💬 Notas (opcional):
[____________________]

[Enviar para verificación]
```

> [!info] Verificación
> El creador del plan verificará tu pago manualmente. Recibirás una notificación cuando sea aprobado.

### Paso 6: Plan Agregado

```
REVISIÓN FINAL:

✅ Plan comprado exitosamente
📋: "Maratón 42k - Plan 12 Semanas"
👤: Por Carlos Rodríguez
💰: $19.99 USD (verificado)

⚠️ Esperando aprobación del pago
   Recibirás una notificación cuando esté listo.

[Ir a Mis Planes]
```

---

## ✅ Estado Final

| Elemento | Estado |
|----------|--------|
| **Plan comprado** | En lista de planes comprados |
| **Acceso** | Pendiente (si es pago) / Inmediato (si es gratis) |
| **Pago** | Verificación pendiente |
| **Visibilidad** | Visible en "Mis Planes" |

---

## 📊 Plan Disponible

```
MIS PLANES COMPRADOS

📋: "Maratón 42k - Plan 12 Semanas"
👤: Carlos Rodríguez
📅: Semana 1 de 12
📊 Progreso: 0%
🎯 Objetivo: Completar en 12 semanas

COMENZAR:
├── [Ver Calendario]
├── [Iniciar Primera Sesión]
└── [Ver Detalles del Plan]
```

---

## 🔄 Flujo de Ejecución

Una vez aprobado el pago:

```
1. Ver calendario de sesiones
   ↓
2. Seleccionar sesión del día
   ↓
3. Ejecutar con cronómetro o manual
   ↓
4. Registrar datos post-sesión
   ↓
5. Calificar al finalizar (opcional)
```

### Paso 3a: Inicio con Cronómetro Nativo

```
PANTALLA DEL CRONÓMETRO

┌─────────────────────┐
│   ENTRENAMIENTO     │
│                     │
│     00:00:00        │
│      TIEMPO         │
│                     │
│ Ritmo obj: 6:00/km  │
│                     │
│ [  START  ]         │
└─────────────────────┘
```

### Paso 3b: Registro Post-Sesión

```
SESION COMPLETADA

Tiempo total:     45:30
Distancia:        [__8__] km
Ritmo calculado:  5:41/km

💪 Sensaciones (1-10): [6]

📝 Notas:
[ Viento en contra todo el recorrido ]

[GUARDAR SESIÓN]
```

---

## 🔄 Flujos Relacionados

- [[Cronómetro Nativo]] - Detalle de la funcionalidad
- [[Flujo 5 - Persona revisión Diaria]] - Cómo el creador ve la ejecución
- [[Calendario Unificado]] - Vista de todas las sesiones

---

## 🔗 Navegación

**Anterior:** [[Flujo 1 - Persona crea Plan]]  
**Siguiente:** [[Flujo 4 - Persona revisa Semana]]  
**Relacionados:** [[Cronómetro Nativo]] | [[Persona]] | [[Calendario Unificado]]

---

*Última actualización: 2026-03-18*
*Versión: 2.0 - Modelo P2P*
