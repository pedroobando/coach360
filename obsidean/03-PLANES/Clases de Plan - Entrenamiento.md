---
date: 2026-03-15
tags: [coachrun, planes, entrenamiento, deporte, ejercicio, disciplinas]
fecha-creacion: 2026-03-15
---

# Clases de Plan: Entrenamiento

> **"El movimiento es medicina. La estructura es la receta."**

---

## 📋 Definición

Los **Planes de Entrenamiento** son aquellos enfocados en actividad física, ejercicio y desarrollo deportivo.

Abarcan desde running hasta crossfit, desde natación hasta musculación. Cada disciplina tiene sus propias [[Unidades de Medida|unidades de medida]] y estructura.

---

## 🏃 Disciplinas Soportadas

Ver lista completa: [[Disciplinas y Especialidades]]

### Disciplinas Iniciales

| Disciplina | Descripción | Unidades Comunes |
|------------|-------------|------------------|
| **Running** | Carrera a pie | km, min/km, tiempo |
| **10k** | Carrera 10 kilómetros | km, ritmo, tiempo |
| **21k** | Media maratón | km, ritmo, tiempo |
| **42k** | Maratón completo | km, ritmo, tiempo |
| **Triatlón** | Natación + Ciclismo + Running | km, tiempo, transiciones |
| **Natación Aguas Abiertas** | Natación en mar/lago | m, tiempo, temperatura |
| **Ciclismo** | Bicicleta de ruta | km, tiempo, velocidad |
| **Mountbike** | Ciclismo de montaña | km, tiempo, desnivel |
| **Crossfit** | Entrenamiento funcional intensivo | repeticiones, rondas, peso |
| **Musculación** | Entrenamiento con pesas | series, repeticiones, peso |
| **Funcionales** | Ejercicios funcionales | repeticiones, tiempo, rondas |

---

## 🧱 Estructura de Bloques

Los planes de entrenamiento se organizan en bloques configurables:

### Bloques por Defecto

```
PLAN DE ENTRENAMIENTO
├── Calentamiento (C+)
│   ├── Actividad 1
│   └── Actividad 2
├── Base (opcional)
│   └── Actividad
├── Trabajo (Principal)
│   ├── Actividad 1
│   ├── Actividad 2
│   └── Actividad 3
└── Vuelta a la Calma
    ├── Actividad 1
    └── Actividad 2
```

**Nota:** El coach puede modificar, agregar o eliminar bloques según su metodología.

---

## 📝 Ejemplo Completo: Plan 10k (8 semanas)

### Información General

- **Título:** "10k Sub-50 Minutos - Plan 8 Semanas"
- **Disciplina:** Running (10k)
- **Duración:** 8 semanas
- **Tipo:** [[Tipos de Plan - Grupal vs Individual|Individual]]
- **Precio:** $19.99/mes

### Objetivo

Completar 10 kilómetros en menos de 50 minutos (ritmo 5:00/km).

### Fases del Plan

| Fase | Semanas | Enfoque | Volumen |
|------|---------|---------|---------|
| **Base** | 1-2 | Resistencia aeróbica | 20-25 km/semana |
| **Desarrollo** | 3-5 | Calidad + volumen | 25-30 km/semana |
| **Específico** | 6-7 | Ritmo de carrera | 30 km/semana |
| **Taper** | 8 | Recuperación + pico | 20-15 km/semana |

---

## 🗓️ Ejemplo de Semana Típica

### Semana 4 (Fase de Desarrollo)

#### DOMINGO
```
Bloque: Base
├── Trote suave continuo
├── Unidad: Distancia
├── Valor: 8 km
├── Intensidad: Zona 2 (conversacional)
└── Notas: "Mantener ritmo constante, no forzar"
```

#### LUNES
```
Descanso activo (caminata ligera opcional)
```

#### MARTES
```
Bloque: Calentamiento
├── Trote suave: 10 min
├── Movilidad articular: 5 min

Bloque: Trabajo (Principal)
├── Series de 800m
├── Repeticiones: 6
├── Ritmo objetivo: 5:00/km
├── Descanso: 2 min entre series
└── Notas: "Mantener ritmo constante, últimas 2 pueden costar más"

Bloque: Vuelta a la Calma
├── Trote suave: 10 min
└── Estiramientos: 5 min
```

#### MIÉRCOLES
```
Descanso total
```

#### JUEVES
```
Bloque: Trabajo
├── Carrera continua
├── Distancia: 6 km
├── Ritmo: 5:30/km
└── Intensidad: Zona 3
```

#### VIERNES
```
Descanso o entrenamiento complementario (fuera de app)
```

#### SÁBADO
```
Bloque: Base (Largo)
├── Trote largo
├── Distancia: 10 km
├── Ritmo: 6:00/km
└── Notas: "Ritmo cómodo, enfocarse en tiempo de pie"
```

---

## 📊 Variables Configurables

### Unidades de Medida

| Variable | Unidades | Uso |
|----------|----------|-----|
| **Distancia** | km, m, millas | Running, ciclismo |
| **Tiempo** | minutos, segundos | Todos los deportes |
| **Ritmo** | min/km, min/100m | Running, natación |
| **Velocidad** | km/h, mph | Ciclismo |
| **Repeticiones** | número entero | Crossfit, musculación |
| **Series** | número entero | Musculación, series |
| **Peso** | kg, lb | Musculación |
| **Intensidad** | Zona cardíaca, %FTP, RPE 1-10 | Todos |
| **Descanso** | minutos, segundos | Entre series |

---

## 🎯 Tipos de Sesiones

### Running/Carrera

1. **Trote suave (Easy)**
   - Ritmo conversacional
   - Zona 2 cardíaca
   - Objetivo: Recuperación

2. **Carrera continua (Steady)**
   - Ritmo sostenido
   - Zona 3 cardíaca
   - Objetivo: Resistencia

3. **Series (Intervals)**
   - Repeticiones de distancia/tiempo
   - Ritmo objetivo específico
   - Descanso controlado
   - Objetivo: Velocidad

4. **Fartlek**
   - Cambios de ritmo irregulares
   - Objetivo: Velocidad + resistencia

5. **Largo (Long Run)**
   - Mayor distancia de la semana
   - Ritmo cómodo
   - Objetivo: Resistencia aeróbica

### Musculación/Crossfit

1. **Fuerza máxima**
   - Peso alto
   - Repeticiones: 1-5
   - Series: 3-5

2. **Hipertrofia**
   - Peso medio-alto
   - Repeticiones: 8-12
   - Series: 3-4

3. **Resistencia muscular**
   - Peso medio
   - Repeticiones: 15-20
   - Series: 3-4

4. **EMOM** (Every Minute On the Minute)
   - Trabajo cada minuto
   - Objetivo: Condición física

5. **AMRAP** (As Many Rounds As Possible)
   - Máximo de rondas en tiempo definido
   - Objetivo: Resistencia

---

## 💡 Ejemplos por Disciplina

### Natación Aguas Abiertas

```
Semana 3 - Miércoles

Bloque: Calentamiento
├── Nado suave: 200m
├── Técnica de brazada: 100m

Bloque: Trabajo
├── Series de 400m
├── Repeticiones: 4
├── Ritmo: Crucero (85% esfuerzo)
├── Descanso: 2 min entre series

Bloque: Vuelta
├── Nado suave: 200m
└── Estiramientos en playa
```

### Crossfit

```
Semana 2 - Viernes

Bloque: Calentamiento
├── 500m row
├── Movilidad dinámica: 5 min

Bloque: Trabajo (WOD)
├── 5 Rondas de:
│   ├── 10 thrusters (40kg)
│   ├── 15 pull-ups
│   └── 20 box jumps
└── Time cap: 20 minutos

Bloque: Accesorio
├── Core: 3x20 abdominales
└── Movilidad: 5 min
```

---

## 🔗 Navegación

**Anterior:** [[Tipos de Plan - Grupal vs Individual]]  
**Siguiente:** [[Clases de Plan - Nutrición]]  
**Relacionados:** [[Disciplinas y Especialidades]] | [[Unidades de Medida]] | [[Cronómetro Nativo]] | [[Flujo 3 - Atleta ejecuta Sesión]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coachrun #planes #entrenamiento #deporte #ejercicio #running*