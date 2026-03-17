---
date: 2026-03-15
tags: [coach360, funcionalidades, cronometro, temporizador, gps, nativo]
fecha-creacion: 2026-03-15
---

# Cronómetro Nativo

> **"Democratizando el entrenamiento profesional. No necesitas un reloj GPS de $500. Tu smartphone es suficiente."**

---

## 📋 Definición

El **Cronómetro Nativo** es una funcionalidad integrada en la app que permite a los [[Atleta|atletas]] registrar sus sesiones de entrenamiento sin necesidad de reloj GPS externo.

Es uno de los **diferenciadores clave** de Coach360.

---

## 🎯 Propósito

### Problema que Resuelve

| Sin Coach360 | Con Cronómetro Nativo |
|--------------|----------------------|
| Dependencia de Garmin, Polar, etc. ($200-$600) | Solo necesitas tu smartphone |
| Datos dispersos en múltiples apps | Todo en Coach360 |
| Sincronización manual | Automática e integrada |
| Barrera de entrada económica | Accesible para todos |

### Democratización

- Atletas de cualquier nivel económico pueden acceder a entrenamiento profesional
- Elimina la excusa "no tengo reloj GPS"
- Nivelamos el campo de juego

---

## ⚡ Funcionalidades

### Durante la Sesión

| Función | Descripción | Detalles |
|---------|-------------|----------|
| **Start** | Inicia cronómetro | Inicio preciso del tiempo |
| **Pantalla Activa** | Display grande | Tiempo transcurrido visible |
| **Bloqueo** | Pantalla bloqueada | Evita toques accidentales |
| **Marcas de Vuelta** | Lap button | Para series/intervalos |
| **Pausa** | Pausa temporal | Motivo opcional (semáforo, etc.) |
| **End** | Finaliza sesión | Guarda tiempo total |

### Post-Sesión

| Función | Descripción | Opcional |
|---------|-------------|----------|
| **Revisión** | Muestra tiempo total | Editable si hay error |
| **Distancia** | Ingreso manual | Si se conoce (ej: pista 400m) |
| **Ritmo** | Cálculo automático | tiempo ÷ distancia |
| **Segmentos** | Desglose por vueltas | Si se marcaron |
| **Guardar** | Registro definitivo | En historial del atleta |

---

## 📱 Interfaz de Usuario

### Pantalla Principal del Cronómetro

```
┌─────────────────────────────┐
│      ENTRENAMIENTO          │
│                             │
│      ┌───────────┐          │
│      │  00:42:15 │          │
│      │  TIEMPO   │          │
│      └───────────┘          │
│                             │
│  Ritmo objetivo: 5:30/km   │
│                             │
│  [  LAP  ]     [  END  ]    │
│                             │
└─────────────────────────────┘
```

### Pantalla de Resumen

```
┌─────────────────────────────┐
│    SESIÓN COMPLETADA        │
│                             │
│  Tiempo:        42:15       │
│  Distancia:     [__10__] km │
│  Ritmo:         4:13/km     │
│                             │
│  Sensaciones (1-10):        │
│  [1] [2] [3] [4] [5] [6]    │
│  [7] [8] [9] [10]           │
│                             │
│  Notas: [               ]   │
│                             │
│  [📷 Subir fotos]           │
│                             │
│      [ GUARDAR ]            │
└─────────────────────────────┘
```

---

## 🔄 Flujo de Uso

### Paso a Paso

1. **Atleta abre app** → Va a día actual del [[Calendario Unificado]]
2. **Selecciona sesión** → Ve detalle del plan
3. **Toca "Start"** → Inicia cronómetro
4. **Realiza entrenamiento** → Cronómetro corre en segundo plano
5. **Opcional: Marca vueltas** → Si son series/intervalos
6. **Toca "End"** → Finaliza sesión
7. **Ingresa distancia** → Si la conoce
8. **Registra sensaciones** → Escala 1-10
9. **Opcional: Sube evidencias** → Fotos/videos
10. **Guarda sesión** → Datos disponibles para el coach

### Ejemplo Práctico

**Escenario:** Martes, series de 800m

```
COACH: "6x800m a ritmo 5:00/km, rec 2min"

ATLETA:
1. Start cronómetro
2. Calentamiento (10 min)
3. Vuelta 1 (800m) → Lap [2:28]
4. Descanso (2 min)
5. Vuelta 2 (800m) → Lap [2:30]
6. ... (repetir 6 veces)
7. Vuelta a la calma (10 min)
8. End cronómetro
9. Distancia total: 7.2km
10. Guardar

RESULTADO:
- Tiempo total: 42:15
- Tiempo en movimiento: 38:00
- Ritmo promedio: 5:52/km
- Series: 6 vueltas registradas
```

---

## 📊 Datos Capturados

| Dato | Origen | Precisión |
|------|--------|-----------|
| **Tiempo total** | Cronómetro nativo | Alta (ms) |
| **Tiempo movimiento** | Cronómetro - pausas | Alta |
| **Hora inicio** | Automático al Start | Exacta |
| **Hora fin** | Automático al End | Exacta |
| **Distancia** | Ingreso manual | Depende del atleta |
| **Ritmo promedio** | Cálculo automático | Preciso si distancia exacta |
| **Segmentos/vueltas** | Marcas manuales | Exactas |

---

## 🆚 Comparativa: Cronómetro Nativo vs GPS Externo

| Característica | Cronómetro Nativo | GPS Externo (Garmin, etc.) |
|----------------|-------------------|---------------------------|
| **Precisión tiempo** | ✅ Alta | ✅ Alta |
| **Precisión distancia** | ⚠️ Manual (depende del atleta) | ✅ Automática (satélite) |
| **Mapa de ruta** | ❌ No | ✅ Sí |
| **Ritmo en tiempo real** | ❌ No (solo al final) | ✅ Sí |
| **Costo** | ✅ Gratis (incluido) | ❌ $200-$600 |
| **Requerimiento** | ✅ Solo smartphone | ❌ Reloj + smartphone |
| **Accesibilidad** | ✅ Universal | ⚠️ Limitada |
| **Datos avanzados** | ❌ Básicos | ✅ FC, cadencia, VO2max |

### ¿Cuál Usar?

**Cronómetro Nativo es ideal para:**
- Pista de atletismo (distancia conocida)
- Rutas predefinidas (ej: 5km marcados en el parque)
- Entrenamientos en gimnasio (series, pesas)
- Atletas principiantes sin reloj GPS

**GPS Externo es mejor para:**
- Rutas nuevas o desconocidas
- Trail running (sin marcadores)
- Datos avanzados de rendimiento
- Atletas serios/competitivos

---

## 🔗 Integración Opcional

### Sincronización con Wearables (Futuro)

Si el atleta tiene reloj GPS:
- Importar datos de Garmin, Polar, Suunto
- Combinar: tiempo del wearable + estructura de Coach360
- Validar: comparar datos manuales vs GPS

**Nota:** Esta es una funcionalidad futura (v2.0)

---

## 📝 Casos de Uso

### Caso 1: Pista de Atletismo

**Escenario:** Series de 400m en pista olímpica

```
ATLETA: "Sé exactamente cuánto corro"
- Pista = 400m exactos
- Marca 6 vueltas = 2.4km exactos
- Cronómetro nativo es perfecto
- Ingresa distancia manual: 2.4km
- Ritmo calculado: preciso
```

### Caso 2: Ruta Predefinida

**Escenario:** Carrera continua de 10km en parque marcado

```
ATLETA: "Conozco la ruta de 10km"
- Ruta señalizada cada km
- Cronómetro nativo + distancia conocida
- Ritmo promedio: preciso
- No necesita GPS
```

### Caso 3: Gimnasio

**Escenario:** Entrenamiento de fuerza

```
ATLETA: "Series de pesas"
- No hay distancia que medir
- Solo tiempo de sesión
- Cronómetro nativo suficiente
- Registra series/repeticiones manualmente
```

---

## 💡 Ventajas Competitivas

1. **Inclusión Económica**
   - Atletas de bajos recursos pueden entrenar profesionalmente
   - Sin inversión inicial en hardware

2. **Simplicidad**
   - Una sola app para todo
   - No sincronizar múltiples dispositivos
   - Menos tecnología = menos fallas

3. **Precisión Aceptable**
   - Para el 80% de los atletas, es suficiente
   - Running en pista o rutas conocidas
   - Entrenamientos de gimnasio

4. **Batería del Smartphone**
   - Usa menos batería que GPS continuo
   - Pantalla puede bloquearse
   - Funciona en segundo plano

---

## 🔗 Navegación

**Anterior:** [[Disciplinas y Especialidades]]  
**Siguiente:** [[Calendario Unificado]]  
**Relacionados:** [[Flujo 3 - Atleta ejecuta Sesión]] | [[Persona]] | [[Clases de Plan - Entrenamiento]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coach360 #funcionalidades #cronometro #temporizador #gps #nativo*