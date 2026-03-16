---
date: 2026-03-15
tags: [coachrun, flujo, creacion, plan-individual, coach]
fecha-creacion: 2026-03-15
---

# Flujo 2: Coach crea Plan Individual

> **"Personalización total. Un atleta, un plan, atención exclusiva."**

---

## 📋 Objetivo

Crear un plan de entrenamiento o nutrición **personalizado** para una [[Persona|persona]] específica, adaptado a sus condiciones particulares.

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

**Selección:** "Plan Individual"

```
SELECCIONAR TIPO:
○ Plan Grupal (múltiples atletas)
● Plan Individual (un atleta)
```

### Paso 3: Seleccionar Atleta

```
BUSCAR ATLETA:
├── Campo de búsqueda: "María..."
├── Resultados:
│   ├── María González (ID: atl_001)
│   ├── María López (ID: atl_023)
│   └── María Rodríguez (ID: atl_045)
└── Seleccionar: María González

PERFIL DEL ATLETA:
├── Foto: [imagen]
├── Nombre: María González
├── Edad: 32 años
├── Histórico:
│   ├── Planes completados: 2
│   ├── Lesiones: Rodilla (hace 2 meses)
│   └── Mejor ritmo 10k: 5:45/km
├── Objetivo actual: 10k en 50min
├── Disponibilidad: 4 días/semana
└── [Confirmar selección]
```

### Paso 4: Personalizar Plan

#### 4.1 Información General

```
TÍTULO: "María González - 10k Personalizado"
DESCRIPCIÓN: "Plan adaptado para María..."
DISCIPLINA: Running → 10k
DURACIÓN: 8 semanas
```

#### 4.2 Consideraciones Específicas

```
PERSONALIZACIÓN PARA MARÍA:

Historial:
├── Lesión de rodilla hace 2 meses
└── → Menor impacto inicial

Objetivo:
├── 10k en 50min
└── → Ritmo objetivo 5:00/km

Disponibilidad:
├── Solo 4 días/semana
└── → Ajustar volumen
```

#### 4.3 Constructor Semanal

```
SEMANA 1 (Adaptada para María):

DOM: Descanso
LUN: Descanso
MAR: Calentamiento + 5k suave (recuperación)
     Nota: "María, recuerda calentar bien la rodilla"
MIE: Descanso
JUE: Calentamiento + 6x800m (ritmo objetivo)
VIE: Descanso
SAB: 8k continuo @ ritmo cómodo
```

### Paso 5: Configurar Precio

**Regla:** Planes individuales siempre son de pago (no pueden ser gratuitos).

```
PRECIO DEL PLAN:

Plan Individual → OBLIGATORIAMENTE DE PAGO

Precio: $____ (mín $4.99, máx $49.99)
Sugerido para este nivel: $19.99

Moneda: USD
Suscripción: Mensual
```

### Paso 6: Revisar y Confirmar

**Resumen del Plan:**

```
REVISIÓN FINAL:

📋 Plan: "María González - 10k Personalizado"
👤 Atleta: María González (ID: atl_001)
🏃 Disciplina: Running (10k)
📅 Duración: 8 semanas
💰 Precio: $19.99/mes

PERSONALIZACIONES:
• Menor impacto inicial (lesión rodilla)
• Ritmo objetivo 5:00/km
• 4 días/semana según disponibilidad
• Notas personalizadas en sesiones clave

⚠️ IMPORTANTE:
• Solo María verá este plan
• Cambios solo afectan a María
• María recibirá notificación privada

[Cancelar]        [Enviar a María]
```

### Paso 7: Envío y Activación

**Al confirmar:**

1. Plan se guarda en base de datos
2. Se vincula exclusivamente a María
3. Notificación push privada a María:
   ```
   "¡Nuevo plan personalizado! 
   Carlos te ha creado: '10k Personalizado'. 
   Ver en calendario →"
   ```
4. Plan aparece en [[Calendario Unificado]] de María

---

## ✅ Estado Final

| Elemento | Estado |
|----------|--------|
| **Plan creado** | En biblioteca del coach |
| **Plan asignado** | Vinculado a María (exclusivo) |
| **Notificación** | Enviada solo a María |
| **Visibilidad** | Solo María y el coach |
| **Sincronización** | No aplica (es exclusivo) |
| **Estado** | Activo |

---

## 📊 Post-Envío

### Dashboard del Coach

```
PLAN ACTIVO: María González - 10k Personalizado

Estadísticas:
├── Atleta: María González
├── Tipo: Individual
├── Progreso: Semana 2 de 8
├── Cumplimiento: 85%
└── Última sesión: Ayer (completada)

Acciones disponibles:
├── [Editar plan] (solo afecta a María)
├── [Ver evolución]
├── [Enviar mensaje]
└── [Ajustar próxima semana]
```

---

## 🆚 Diferencias con Plan Grupal

| Aspecto | Plan Individual | Plan Grupal |
|---------|-----------------|-------------|
| **Destinatario** | 1 atleta específico | Múltiples atletas |
| **Sincronización** | No aplica | Sí, en tiempo real |
| **Personalización** | Máxima | Estándar para grupo |
| **Precio** | Siempre pago | Puede ser gratis |
| **Edición posterior** | Solo afecta a ese atleta | Afecta a todo el grupo |
| **Comunicación** | Siempre privada | Masiva o individual |
| **Visibilidad** | Coach + atleta exclusivo | Coach + todo el grupo |

---

## 💡 Casos de Uso

### Caso 1: Recuperación de Lesión

**Atleta:** María - Plan grupal de maratón
**Problema:** Lesión de rodilla hace 2 meses
**Solución:** Plan individual complementario con:
- Menor impacto en días específicos
- Ejercicios de fortalecimiento
- Progresión más conservadora

### Caso 2: Objetivo Diferente

**Atleta:** Juan - Grupo corre 21k
**Objetivo personal:** Correr 42k
**Solución:** Plan individual con:
- Mayor volumen de kilómetros
- Sesiones más largas
- Ritmos diferentes

### Caso 3: Nivel Diferente

**Atleta:** Ana - Grupo de avanzados
**Nivel:** Principiante
**Solución:** Plan individual con:
- Progresión más lenta
- Menor intensidad
- Más días de descanso

---

## 🔄 Flujos Relacionados

- [[Flujo 1 - Coach crea Plan Grupal]] - Crear plan para grupo
- [[Flujo 5 - Coach revisión Diaria]] - Seguimiento del plan individual
- [[Flujo 4 - Coach revisa Semana]] - Análisis semanal individual

---

## 🔗 Navegación

**Anterior:** [[Flujo 1 - Coach crea Plan Grupal]]  
**Siguiente:** [[Flujo 3 - Atleta ejecuta Sesión]]  
**Relacionados:** [[Tipos de Plan - Grupal vs Individual]] | [[Estructura del Plan]] | [[Persona]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coachrun #flujo #creacion #plan-individual #coach*