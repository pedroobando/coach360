---
tags: [coachrun, actor, atleta, suscriptor, deportista]
fecha-creacion: 2024-03-12
---

# Atleta (Suscriptor/Deportista)

> **"Accede a entrenamiento profesional desde tu smartphone. Sin GPS caro, sin complicaciones."**

---

## 👤 Definición

El **Atleta** es el ejecutor de planes de entrenamiento y nutrición. Recibe instrucciones de uno o varios [[Coach|coaches]], las cumple y reporta resultados.

No tiene capacidad de editar planes, solo de ejecutarlos, registrar datos y calificar la experiencia.

En el modelo [[02 - Modelo de Negocio|OnlyFans aplicado a deportes]], el atleta es el "suscriptor" que paga mensualmente por acceder a contenido exclusivo (planes).

---

## 🎯 Objetivos Principales

1. **Entender** claramente qué debe hacer cada día
2. **Ejecutar** el plan asignado fielmente
3. **Registrar** sus sesiones (tiempo, distancia, sensaciones)
4. **Subir evidencias** solicitadas por el coach
5. **Ver su progreso** y evolución en el tiempo
6. **Calificar planes** para ayudar a otros atletas

---

## ⚡ Funcionalidades Disponibles

### Recepción de Planes

**Vista Principal:**
- [[Calendario Unificado]] - Todos los planes en un solo lugar
- Vista semanal (Domingo a Sábado)
- Indicador de origen: Plan Grupal o Plan Individual
- Badge de disciplina (Running, Nutrición, Crossfit, etc.)

**Detalle de Sesión:**
- Descripción completa del coach
- [[Estructura del Plan|Bloques estructurados]]: Calentamiento / Trabajo / Vuelta
- [[Unidades de Medida|Variables]]: tiempo, distancia, repeticiones, peso
- Glosario desplegable de abreviaturas del coach

### Ejecución de Sesiones

**[[Cronómetro Nativo]]:**
- Botón "Start" - Inicia temporizador
- Pantalla bloqueada durante ejecución
- Marcas de vuelta (para series)
- Botón "End" - Finaliza y guarda

**Registro Post-Sesión:**
- Tiempo total (del cronómetro o ingreso manual)
- Distancia recorrida (ingreso manual)
- Ritmo calculado automático
- Registro de sensaciones (escala 1-10)
- Notas personales opcionales

**Evidencias:**
- Subida de fotos (antes/después)
- Subida de videos cortos
- Máximo 3 archivos por tipo
- Solo si el coach las solicitó

### Gestión de Incumplimiento

**Botón "Saltar Sesión":**
- Marca como no completada
- Motivo opcional:
  - Descanso adicional
  - Lesión
  - Trabajo/compromisos
  - Otro
- **Importante**: La sesión saltada **NO se recupera**, pasa al siguiente día
- Coach recibe notificación de omisión

### Visualización de Progreso

**Historial:**
- Semanas anteriores completadas
- Tendencia de cumplimiento
- Racha actual (streak)

**Estadísticas:**
- Ritmos promedios semanales
- Volumen semanal (kilómetros/tiempo total)
- Consistencia: % de sesiones completadas
- Comparativa de misma sesión en semanas diferentes

### Calificación de Planes

**[[Sistema de Calificaciones]]:**
- Calificación 1-5 estrellas post-plan
- Comentario opcional
- Visible públicamente para otros atletas
- Ayuda a elegir mejores coaches

---

## 📊 Datos que Registra

| Dato | Origen | Obligatorio |
|------|--------|-------------|
| **Tiempo total** | Cronómetro o manual | Sí |
| **Distancia** | Ingreso manual | Opcional |
| **Ritmo promedio** | Cálculo automático | - |
| **Sensaciones (1-10)** | Post-sesión | Opcional pero recomendado |
| **Evidencias** | Fotos/videos | Si el coach lo solicitó |
| **Notas personales** | Texto libre | Opcional |

---

## 🔗 Relaciones

- **[[Coach]]** - Emisor de planes, supervisor de su trabajo
- **[[Tipos de Plan - Grupal vs Individual|Plan Grupal]]** - Plan compartido con otros atletas
- **[[Tipos de Plan - Grupal vs Individual|Plan Individual]]** - Plan exclusivo

---

## 🆚 Multidisciplina

Un atleta puede tener **múltiples coaches simultáneamente**:

**Ejemplo - María (Preparando Maratón):**
- **Coach Running:** Plan de entrenamiento para 42k
- **Coach Gimnasio:** Plan de fortalecimiento de piernas
- **Nutricionista:** Plan de alimentación para maratonistas

**Ventajas:**
- Especialización por área
- Diferentes perspectivas profesionales
- Abordaje integral del objetivo

**Responsabilidad del Atleta:**
- Administrar su propio tiempo
- No es responsabilidad de la app coordinar horarios
- El atleta decide qué día y hora hacer cada plan

---

## 🗓️ Calendario Unificado

**Vista por Día:**
```
MARTES 12 DE MARZO
─────────────────────
🏃 07:00 AM - Running (Coach Carlos)
   Maratón 42k - Semana 4
   [Start] [Ver detalle]

🏋️ 06:00 PM - Musculación (Coach Ana)
   Fortalecimiento Piernas
   [Start] [Ver detalle]

🥗 Todo el día - Nutrición (Nutricionista Luis)
   Plan Maratón - Día 28
   [Ver menú] [Check comidas]
```

**Vista Semanal:**
- Domingo a Sábado
- Colores por disciplina
- Indicadores de cumplimiento
- Acceso rápido al día actual

---

## 🚨 Restricciones

### No Puede:
- ❌ Editar planes recibidos
- ❌ Crear sus propios planes
- ❌ Ver planes de otros atletas
- ❌ Ver calificaciones privadas

### Sí Puede:
- ✅ Ejecutar o saltar sesiones
- ✅ Registrar datos post-sesión
- ✅ Subir evidencias
- ✅ Ver su progreso histórico
- ✅ Calificar planes (1-5 estrellas)
- ✅ Cancelar suscripción mensual

---

## 💳 Monetización (Lado del Atleta)

### Suscripción Mensual
- Paga al inicio de cada mes
- Acceso a todos los planes activos
- Precio fijado por el coach ($4.99-$49.99)

### Cancelación
- Puede cancelar en cualquier momento
- Acceso hasta final del mes pagado
- No hay reembolsos parciales

### Planes Gratuitos
- Puede probar planes gratis (limitados)
- Máximo 2 semanas de duración
- Funcionalidades restringidas

---

## 💡 Estrategias para el Atleta

### Para Elegir Coach
1. Revisar [[Sistema de Calificaciones|calificaciones 1-5 estrellas]]
2. Ver especialidades y experiencia
3. Empezar con [[Planes Gratuitos vs Pagos|plan gratis]] si disponible
4. Leer comentarios de otros atletas

### Para Maximizar Resultados
1. Ser consistente (cumplir > 80% de sesiones)
2. Registrar datos completos post-sesión
3. Subir evidencias solicitadas
4. Comunicarse con el coach si hay dudas
5. Usar [[Cronómetro Nativo]] para precisión

---

## 🔗 Navegación

**Anterior:** [[Coach]]  
**Siguiente:** [[Estructura del Plan]]  
**Relacionados:** [[Calendario Unificado]] | [[Cronómetro Nativo]] | [[Sistema de Calificaciones]] | [[Flujo 3 - Atleta ejecuta Sesión]] | [[Atletas.base|Base de Datos Atletas]] | [[Plan-DB-Fields|Entidad Plan]]

---

*Fecha de creación: 2024-03-12*  
*Tags: #coachrun #atleta #actor #suscriptor #deportista*