---
date: 2026-03-18
tags: [coach360, planes, estructura, campos, datos, semanas]
fecha-creacion: 2026-03-15
---

# Estructura del Plan

> **"Un plan bien estructurado es la diferencia entre entrenar y entrenar bien."**

---

## 📋 Definición

La **Estructura del Plan** define cómo se organizan y almacenan los datos de cada plan de entrenamiento o nutrición. Es el esqueleto técnico que permite:

- Crear planes consistentes
- Generar estadísticas precisas
- Comparar evolución del atleta

---

## 🏗️ Campos Principales

### 1. Identificación

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| **ID** | UUID | Identificador único | `plan_123e4567-e89b-12d3` |
| **Título** | String | Nombre descriptivo | "Maratón 42k - Iniciación" |
| **Descripción** | Text | Detalles del plan | "Plan para primer maratón..." |
| **Persona Creadora ID** | UUID | Creador del plan | `persona_abc123` |

### 2. Categoría y Disciplina

| Campo | Valores | Descripción |
|-------|---------|-------------|
| **Categoría** | Entrenamiento / Nutrición | Contenido del plan |
| **Disciplina** | [[Disciplinas y Especialidades]] | Área deportiva |

### 3. Duración y Fechas

| Campo | Formato | Descripción | Ejemplo |
|-------|---------|-------------|---------|
| **Duración** | Número (semanas) | Cuántas semanas dura | `8`, `12`, `16` |
| **Fecha Inicio** | Date | Cuándo empieza | `2024-03-17` |
| **Fecha Fin** | Date | Cuándo termina (calculada) | `2024-05-12` |

**Nota importante:** La semana va de **Domingo a Sábado** (no Lunes a Domingo).

### 4. Configuración de Bloques

Ver sección "Bloques del Plan" abajo.

### 5. Monetización

| Campo | Valores | Descripción |
|-------|---------|-------------|
| **Es Gratis** | Boolean | true / false |
| **Precio** | Decimal | Si es pago: $4.99 - $49.99 |
| **Moneda** | String | USD (por defecto) |

### 6. Metadata

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **Fecha Creación** | DateTime | Cuándo se creó |
| **Última Modificación** | DateTime | Cuándo se editó |
| **Estado** | Enum | Borrador / Activo / Archivado |

---

## 🧱 Bloques del Plan

Cada día de la semana se divide en **bloques**. Los bloques por defecto son:

### Para Entrenamiento

```
BLOQUES POR DEFECTO:
├── Calentamiento (C+)
├── Base
├── Trabajo (Principal)
└── Vuelta a la Calma
```

**Nota:** El creador puede modificar, agregar o eliminar bloques según su metodología.

### Para Nutrición

```
BLOQUES POR DEFECTO:
├── Desayuno
├── Almuerzo
├── Cena
└── Snack (Colación)
```

---

## 📅 Estructura de una Semana

```json
{
  "semana": 4,
  "fecha_inicio": "2024-03-17",
  "fecha_fin": "2024-03-23",
  "dias": [
    {
      "dia_semana": "Domingo",
      "fecha": "2024-03-17",
      "es_descanso": false,
      "bloques": [...]
    },
    {
      "dia_semana": "Lunes", 
      "fecha": "2024-03-18",
      "es_descanso": false,
      "bloques": [...]
    },
    // ... Martes, Miércoles, Jueves, Viernes
    {
      "dia_semana": "Sábado",
      "fecha": "2024-03-23", 
      "es_descanso": false,
      "bloques": [...]
    }
  ]
}
```

---

## 🏃 Estructura de un Día (Entrenamiento)

### Ejemplo: Martes - Semana 4

```json
{
  "dia_semana": "Martes",
  "fecha": "2024-03-19",
  "es_descanso": false,
  "bloques": [
    {
      "tipo": "Calentamiento",
      "orden": 1,
      "actividades": [
        {
          "nombre": "Trote suave",
          "unidad_medida": "tiempo",
          "valor": 10,
          "unidad": "minutos",
          "intensidad": "Zona 2",
          "notas": "Muy suave, conversacional"
        },
        {
          "nombre": "Movilidad articular",
          "unidad_medida": "tiempo",
          "valor": 5,
          "unidad": "minutos",
          "intensidad": null,
          "notas": "Caderas, tobillos, hombros"
        }
      ]
    },
    {
      "tipo": "Trabajo",
      "orden": 2,
      "actividades": [
        {
          "nombre": "Series de 800m",
          "unidad_medida": "distancia",
          "valor": 800,
          "unidad": "metros",
          "repeticiones": 6,
          "ritmo_objetivo": "5:00",
          "ritmo_unidad": "min/km",
          "descanso": "2 minutos",
          "notas": "Mantener ritmo constante"
        }
      ]
    },
    {
      "tipo": "Vuelta a la Calma",
      "orden": 3,
      "actividades": [
        {
          "nombre": "Trote suave",
          "unidad_medida": "tiempo",
          "valor": 10,
          "unidad": "minutos",
          "intensidad": "Zona 1",
          "notas": "Recuperación total"
        }
      ]
    }
  ]
}
```

---

## 🍽️ Estructura de un Día (Nutrición)

### Ejemplo: Miércoles - Semana 2

```json
{
  "dia_semana": "Miércoles",
  "fecha": "2024-03-20",
  "es_descanso": false,
  "bloques": [
    {
      "tipo": "Desayuno",
      "orden": 1,
      "actividades": [
        {
          "nombre": "Avena con frutas",
          "unidad_medida": "peso",
          "valor": 80,
          "unidad": "gramos",
          "instrucciones": "Avena, plátano, fresas, canela",
          "macros": {
            "proteinas": 12,
            "carbohidratos": 45,
            "grasas": 8
          }
        },
        {
          "nombre": "Café o té",
          "unidad_medida": "volumen",
          "valor": 250,
          "unidad": "ml",
          "instrucciones": "Sin azúcar"
        }
      ]
    },
    {
      "tipo": "Almuerzo",
      "orden": 2,
      "actividades": [...]
    },
    {
      "tipo": "Cena",
      "orden": 3,
      "actividades": [...]
    },
    {
      "tipo": "Snack",
      "orden": 4,
      "actividades": [...]
    }
  ]
}
```

---

## 📊 Datos para Estadísticas

La estructura dispersa permite generar:

**Para Creadores:**
- Volumen semanal por comprador
- Ritmos promedios y tendencias
- Cumplimiento por día/semana

**Para Compradores:**
- Evolución personal en el tiempo
- Comparativa semana a semana
- Streak de cumplimiento
- Mejores ritmos/distancias

---

## 📝 Ejemplos Completos

Ver ejemplos detallados:
- [[Clases de Plan - Entrenamiento]] - Plan de maratón 42k
- [[Clases de Plan - Nutrición]] - Plan de mantenimiento

---

## 🔗 Navegación

**Anterior:** [[Persona]]  
**Siguiente:** [[Clases de Plan - Entrenamiento]]  
**Relacionados:** [[Unidades de Medida]] | [[Disciplinas y Especialidades]] | [[Clases de Plan - Entrenamiento]] | [[Clases de Plan - Nutrición]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-18*
*Tags: #coach360 #planes #estructura #datos #semanas*
