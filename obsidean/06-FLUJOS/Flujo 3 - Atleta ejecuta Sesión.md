---
date: 2026-03-15
tags: [coach360, flujo, ejecucion, atleta, cronometro, evidencias]
fecha-creacion: 2026-03-15
---

# Flujo 3: Atleta ejecuta Sesión

> **"El momento de la verdad. Ejecuta, registra, evoluciona."**

---

## 📋 Objetivo

La [[Persona|persona]] completa su sesión del día utilizando el [[Cronómetro Nativo]] o registro manual, y sube las evidencias requeridas.

---

## 👤 Actor Principal

[[Persona|Atleta]]

---

## 🔄 Paso a Paso

### Paso 1: Vista del Día

**Acción:** El atleta abre la app

```
CALENDARIO UNIFICADO
        ↓
Hoy: Martes 12 de Marzo (destacado)
        ↓
Seleccionar sesión del día
```

**Badge de origen:**
- "Plan Grupal - Maratón CAF 42k" 
- "Plan Individual"

### Paso 2: Preparación

**Ver detalle de sesión:**

```
MARTES - SEMANA 4
Plan: Maratón 42k (Coach Carlos)

BLOQUES:
1. Calentamiento
   ├── Trote suave: 10min
   └── Movilidad: 5min

2. Trabajo (Principal)
   ├── Series de 800m
   ├── Repeticiones: 6
   ├── Ritmo objetivo: 5:00/km
   └── Descanso: 2min entre series

3. Vuelta a la Calma
   ├── Trote suave: 10min
   └── Estiramientos: 5min

NOTAS DEL COACH:
"Mantener ritmo constante. Las últimas 2 pueden costar más."

PREPARAR EQUIPO:
- Zapatillas de running
- Reloj o smartphone
- Agua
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
│ Ritmo obj: 5:00/km  │
│                     │
│ [  START  ]         │
└─────────────────────┘
```

**Durante la sesión:**
1. Botón "Start" → Inicia cronómetro
2. Pantalla se bloquea automáticamente
3. Opcional: Marcar vueltas (Lap) para series
4. Realizar entrenamiento completo
5. Botón "End" → Finaliza sesión

### Paso 3b: Inicio sin Cronómetro

**Si usa reloj propio o GPS externo:**

1. Realizar entrenamiento con método propio
2. Anotar tiempo total manualmente
3. Al finalizar: Ingreso manual de tiempo

### Paso 4: Post-Sesión - Registro de Datos

```
PANTALLA DE RESUMEN

SESION COMPLETADA

Tiempo total:     42:15
Distancia:        [__10__] km
Ritmo calculado:  4:13/km

Segmentos (si aplica):
• Vuelta 1: 2:28
• Vuelta 2: 2:30
• Vuelta 3: 2:29
• Vuelta 4: 2:31
• Vuelta 5: 2:30
• Vuelta 6: 2:27

[Ajustar datos si es necesario]
[Confirmar]
```

### Paso 5: Registro de Sensaciones

```
SENSACIONES (1-10)

¿Qué tan duro fue?

[1] [2] [3] [4] [5] [6] [7] [8] [9] [10]
Fácil                    Difícil

Notas opcionales:
[ Viento fuerte en la   ]
[ recta final           ]

[Continuar]
```

**Escala de sensaciones:**
- 1-3: Muy fácil, podría repetir
- 4-6: Moderado, esfuerzo controlado
- 7-8: Difícil, al límite
- 9-10: Máximo esfuerzo

### Paso 6: Evidencias

**Si el coach las solicitó:**

```
SUBIR EVIDENCIAS

📸 Foto "Antes" (opcional):
[Tomar foto] [Seleccionar de galería]

📸 Foto "Después" (recomendada):
[Tomar foto] [Seleccionar de galería]

🎥 Video corto (opcional):
[Grabar video] [Seleccionar de galería]

Máximo 3 archivos por tipo
[Continuar]
```

### Paso 7: Finalización

```
REVISIÓN FINAL

✅ Sesión completada
✅ Datos registrados
   - Tiempo: 42:15
   - Distancia: 10km
   - Ritmo: 4:13/km
✅ Sensaciones: 6/10
✅ Evidencias: 2 fotos

💬 Notas: "Viento fuerte en recta final"

[GUARDAR SESIÓN]
```

**Al guardar:**
1. Sesión marcada como "Completada"
2. Datos disponibles para el coach en tiempo real
3. Actualización de métricas personales
4. Notificación al coach (opcional según configuración)

---

## ✅ Estado Final

| Elemento | Estado |
|----------|--------|
| **Sesión ejecutada** | Completada |
| **Datos registrados** | Tiempo, distancia, ritmo |
| **Sensaciones** | Registradas (opcional) |
| **Evidencias** | Subidas (si requeridas) |
| **Visibilidad para coach** | Inmediata |
| **Historial del atleta** | Actualizado |

---

## 🔄 Variante: Saltar Sesión

**Cuando el atleta no puede entrenar:**

```
ATLETA ABRE SESIÓN
        ↓
Botón: "No puedo hacerlo hoy"
        ↓
Seleccionar motivo:
○ Descanso adicional
○ Lesión
○ Trabajo/compromisos
○ Falta de energía
○ Otro
        ↓
Confirmar
```

**Resultado:**
- Sesión marcada como "Saltada"
- No se recupera, pasa al siguiente día
- Coach recibe notificación de omisión
- Afecta estadística de cumplimiento

---

## 📊 Datos Capturados

| Dato | Origen | Obligatorio |
|------|--------|-------------|
| **Tiempo total** | Cronómetro o manual | Sí |
| **Distancia** | Ingreso manual | Opcional |
| **Ritmo promedio** | Cálculo automático | - |
| **Hora inicio** | Automático | Sí |
| **Hora fin** | Automático | Sí |
| **Segmentos** | Marcas de vuelta | Opcional |
| **Sensaciones** | Post-sesión | Opcional |
| **Evidencias** | Fotos/videos | Si el coach lo solicitó |
| **Notas** | Texto libre | Opcional |

---

## 💡 Tips para el Atleta

### Para Precisión

1. **Usar cronómetro nativo**
   - Más preciso que manual
   - Calcula ritmo automáticamente

2. **Ingresar distancia correcta**
   - Si conoces la distancia exacta (pista, ruta marcada)
   - Si no, estima lo más cercano posible

3. **Marcar vueltas en series**
   - Permite ver desglose por repetición
   - Útil para análisis del coach

### Para Comunicación

1. **Registra sensaciones honestamente**
   - Ayuda al coach a ajustar el plan
   - 6/10 es diferente a 9/10

2. **Agrega notas relevantes**
   - "Viento fuerte"
   - "Dolor leve en rodilla izquierda"
   - "Me sentí con mucha energía"

3. **Sube evidencias de calidad**
   - Fotos claras
   - Videos cortos (30 segundos)
   - Antes y después para comparación

---

## 🔄 Flujos Relacionados

- [[Cronómetro Nativo]] - Detalle de la funcionalidad
- [[Flujo 5 - Coach revisión Diaria]] - Cómo el coach ve esta ejecución
- [[Calendario Unificado]] - Vista de todas las sesiones

---

## 🔗 Navegación

**Anterior:** [[Flujo 2 - Coach crea Plan Individual]]  
**Siguiente:** [[Flujo 4 - Coach revisa Semana]]  
**Relacionados:** [[Cronómetro Nativo]] | [[Persona]] | [[Calendario Unificado]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coach360 #flujo #ejecucion #atleta #cronometro*