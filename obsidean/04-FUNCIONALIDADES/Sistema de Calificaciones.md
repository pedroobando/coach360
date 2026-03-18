---
date: 2026-03-18
tags: [coach360, funcionalidades, calificaciones, estrellas, reviews, reputacion]
fecha-creacion: 2026-03-15
---

# Sistema de Calificaciones

> **"La transparencia construye confianza. Las calificaciones guían la elección."**

---

## 📋 Definición

El **Sistema de Calificaciones** permite a los compradores calificar los planes que han completado con una escala de **1 a 5 estrellas**, junto con un comentario opcional.

Es una herramienta de **transparencia y reputación** que ayuda a otros compradores a elegir planes y creadores.

---

## 🎯 Propósito

### Problema que Resuelve

| Sin Calificaciones | Con Calificaciones |
|-------------------|-------------------|
| Difícil saber si un plan es bueno | Reviews públicas guían la decisión |
| Creadores sin incentivo de calidad | Competencia por buenas reviews |
| Compradores toman decisiones a ciegas | Información transparente disponible |

### Beneficios

**Para Compradores:**
- Eligen planes basados en experiencias reales
- Evitan planes con malas calificaciones
- Pueden leer comentarios detallados

**Para Creadores:**
- Buenas calificaciones = más compradores
- Feedback constructivo para mejorar
- Diferenciación de la competencia

**Para la App:**
- Calidad general del marketplace
- Creadores de baja calificación destacan
- Comunidad autorregulada

---

## ⭐ Escala de Calificación

### 1 a 5 Estrellas

| Estrellas | Significado | Cuándo Usar |
|-----------|-------------|-------------|
| ⭐ | Muy malo | Plan inútil, creador inexistente |
| ⭐⭐ | Malo | No cumplió expectativas |
| ⭐⭐⭐ | Regular | Cumple lo básico |
| ⭐⭐⭐⭐ | Bueno | Buena experiencia, recomendable |
| ⭐⭐⭐⭐⭐ | Excelente | Excedió expectativas, excepcional |

### Desglose por Estrella

```
⭐ (1 estrella)
├── "No cumplió lo prometido"
├── "Creador nunca respondió"
└── "Plan mal diseñado"

⭐⭐ (2 estrellas)
├── "Deficiente"
├── "Muchos errores"
└── "No lo recomendaría"

⭐⭐⭐ (3 estrellas)
├── "Cumple lo básico"
├── "Nada especial"
└── "Podría ser mejor"

⭐⭐⭐⭐ (4 estrellas)
├── "Buen plan"
├── "Creador atento"
└── "Recomendaría con reservas"

⭐⭐⭐⭐⭐ (5 estrellas)
├── "Excelente experiencia"
├── "Superó mis expectativas"
├── "Creador excepcional"
└── "Totalmente recomendable"
```

---

## 📝 Flujo de Calificación

### Momento de Calificar

**El comprador puede calificar:**
- Al finalizar un plan completo
- Al cancelar suscripción (calificación de experiencia)
- Mensualmente (para planes de duración indefinida)

### Paso a Paso

```
1. Comprador completa/se cancela del plan
        ↓
2. App solicita calificación
        ↓
3. Comprador selecciona 1-5 estrellas
        ↓
4. Opcional: Agrega comentario
        ↓
5. Calificación se publica (anónima o con nombre)
        ↓
6. Creador recibe notificación
        ↓
7. Calificación afecta promedio del creador
```

### Ejemplo de Pantalla

```
┌─────────────────────────────────────┐
│  CALIFICAR PLAN                     │
├─────────────────────────────────────┤
│                                     │
│  Plan: Maratón 42k - 12 semanas    │
│  Creador: Carlos Méndez             │
│                                     │
│  ¿Cómo fue tu experiencia?          │
│                                     │
│  [⭐] [⭐] [⭐] [⭐] [⭐]            │
│   1    2    3    4    5             │
│                                     │
│  Comentario (opcional):             │
│  ┌─────────────────────────────┐    │
│  │ Excelente plan, el creador  │    │
│  │ estuvo muy pendiente.        │    │
│  │ Cumplí mi objetivo de 4hrs. │    │
│  └─────────────────────────────┘    │
│                                     │
│  [ ] Calificar anónimamente         │
│                                     │
│      [ ENVIAR CALIFICACIÓN ]        │
│                                     │
└─────────────────────────────────────┘
```

---

## 📊 Métricas y Promedios

### Cálculo del Promedio

```
Promedio = (Suma de todas las calificaciones) ÷ (Número total de calificaciones)

Ejemplo:
- 50 calificaciones de 5 estrellas = 250
- 30 calificaciones de 4 estrellas = 120
- 10 calificaciones de 3 estrellas = 30
- 5 calificaciones de 2 estrellas = 10
- 5 calificaciones de 1 estrella = 5

Total: 415 ÷ 100 = 4.15 estrellas
```

### Visualización

**En perfil del creador:**
```
CREADOR CARLOS MÉNDEZ ⭐ 4.8

Base de 127 reviews
├── ⭐⭐⭐⭐⭐ 85 reviews (67%)
├── ⭐⭐⭐⭐ 30 reviews (24%)
├── ⭐⭐⭐ 8 reviews (6%)
├── ⭐⭐ 3 reviews (2%)
└── ⭐ 1 review (1%)

Últimas reviews:
• "Excelente plan, muy completo" - ⭐⭐⭐⭐⭐
• "Buen seguimiento del creador" - ⭐⭐⭐⭐
• "Cumplió mis expectativas" - ⭐⭐⭐⭐⭐
```

---

## 🏷️ Visibilidad de Calificaciones

### Públicas

- **Calificación promedio** del creador (visible para todos)
- **Número total de reviews** (transparencia)
- **Distribución** (cuántas de cada estrella)

### Detalle

- **Comentarios recientes** (últimos 10)
- **Filtros:** Más recientes, Mejor calificadas, Peor calificadas

### Privadas

- **Calificaciones individuales** (quién calificó qué)
- Solo visible para el creador y la app

---

## 💬 Comentarios

### Estructura del Comentario

**Obligatorio:** Nada (solo estrellas son requeridas)

**Opcional:**
- Texto libre (máximo 500 caracteres)
- Aspectos destacados (tags predefinidos)
   - "Comunicación"
   - "Profesionalismo"
   - "Resultados"
   - "Plan bien estructurado"

### Ejemplos de Comentarios

**5 estrellas:**
```
"Excelente creador, siempre respondió mis dudas.
El plan fue progresivo y realista. Cumplí mi objetivo
de correr 10k en 50 minutos. Totalmente recomendable!"
```

**4 estrellas:**
```
"Muy buen plan y buena atención. Solo le quito una
estrella porque algunas sesiones eran muy largas para
mi disponibilidad de tiempo. Pero en general excelente."
```

**3 estrellas:**
```
"Cumple lo básico. El plan es adecuado pero el creador
tarda en responder mensajes. Esperaba más seguimiento
por el precio."
```

**2 estrellas:**
```
"El plan tenía errores, repeticiones de sesiones y
faltaba información. El creador mejoró después de
comentarle, pero la experiencia inicial fue mala."
```

**1 estrella:**
```
"Desastroso. El creador nunca respondió mensajes,
el plan tenía sesiones imposibles de completar
y cobró sin entregar el servicio. No recomendable."
```

---

## 🚨 Políticas y Moderación

### Reglas

1. **Una calificación por plan por comprador**
   - No se puede calificar el mismo plan dos veces
   - Si se repite suscripción, se puede actualizar calificación

2. **Calificaciones solo de compradores que completaron**
   - Debe haber estado suscrito al menos 2 semanas
   - Evita calificaciones falsas de competidores

3. **Sin calificaciones falsas**
   - Sistema detecta patrones sospechosos
   - Calificaciones de bots o cuentas fake se eliminan

4. **Respuesta del creador**
   - El creador puede responder a comentarios públicamente
   - Permite aclarar situaciones o agradecer

### Moderación

- Comentarios con lenguaje ofensivo se ocultan
- Sistema de reporte para calificaciones sospechosas
- Equipo de soporte revisa casos conflictivos

---

## 📈 Impacto en el Creador

### Beneficios de Buenas Calificaciones

- ✅ **Mayor visibilidad** en búsquedas (algoritmo favorece buenas notas)
- ✅ **Más conversiones** (compradores eligen planes con ⭐ 4.5+)
- ✅ **Puede cobrar más** (planes premium justificados)
- ✅ **Confianza** de nuevos compradores

### Consecuencias de Malas Calificaciones

- ⚠️ **Menor visibilidad** (aparecen al final de búsquedas)
- ⚠️ **Dificultad para conseguir compradores**
- ⚠️ **Presión para mejorar** o cambiar estrategia
- ⚠️ **Riesgo de eliminación** (si promedio < 2.0 por mucho tiempo)

---

## 💡 Mejores Prácticas para Creadores

### Para Obtener Buenas Calificaciones

1. **Plan bien estructurado**
   - Sin errores ni sesiones imposibles
   - Progresión lógica

2. **Comunicación constante**
   - Responder mensajes en < 24h
   - Feedback semanal constructivo

3. **Seguimiento real**
   - [[Flujo 5 - Persona revisión Diaria|Revisión diaria]] del trabajo
   - Ajustes según evolución

4. **Resultados**
   - Compradores que cumplen objetivos califican mejor
   - Celebrar logros de compradores

5. **Pedir calificaciones**
   - Al final del plan: "Si te gustó, califica por favor"
   - No coerción, solo recordatorio amable

---

## 🔗 Navegación

**Anterior:** [[Calendario Unificado]]  
**Siguiente:** [[Precios y Comisiones]]  
**Relacionados:** [[Persona]] | [[Flujo 4 - Persona revisa Semana]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-18*
*Tags: #coach360 #funcionalidades #calificaciones #estrellas #reviews #reputacion*
