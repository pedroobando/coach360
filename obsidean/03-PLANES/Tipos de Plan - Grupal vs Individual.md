---
date: 2026-03-15
tags: [coach360, planes, tipos, grupal, individual, sincronizacion]
fecha-creacion: 2026-03-15
---

# Tipos de Plan: Grupal vs Individual

> **"Uno es para muchos, sincronizado. El otro es para uno, exclusivo. Ambos tienen el mismo corazón."**

---

## 📋 Definición

Coach360 ofrece dos tipos de planes según la cantidad de destinatarios:

| Tipo | Destinatario | Sincronización | Uso Típico |
|------|--------------|----------------|------------|
| **Grupal** | Múltiples atletas | ✅ Sí | Equipos, eventos masivos |
| **Individual** | 1 atleta específico | ❌ No | Personalización, lesiones |

**Importante:** La estructura interna es idéntica. Solo cambia cómo se distribuye y se actualiza.

---

## 👥 Plan Grupal

### Características

**Destinatarios:**
- Múltiples atletas (2 a ilimitado)
- Todos reciben la misma estructura
- Coach envía una vez, llega a todos

**Sincronización:**
- ✅ Un cambio del coach → Todos los atletas actualizan
- ✅ En tiempo real
- ✅ Notificación push: "El coach actualizó el plan"

**Visibilidad del Atleta:**
- Badge: "Plan Grupal - [Nombre del Grupo]"
- Ve mismo contenido que otros miembros
- No puede editar (solo ejecutar o saltar)

**Ejemplo:**
```
Coach crea: "Maratón CAF 42k - Plan 12 semanas"
├── Atleta Juan recibe el plan
├── Atleta María recibe el plan  
├── Atleta Carlos recibe el plan
└── (30 atletas más...)

Coach edita "Semana 4 - Martes" → Todos ven el cambio
```

### Limitaciones de Planes Grupales Gratis

Ver: [[Planes Gratuitos vs Pagos]]

| Aspecto | Límite |
|---------|--------|
| Duración máxima | 2 semanas |
| Atletas máximos | 30 |
| Planes máximos por coach | 5 |

---

## 👤 Plan Individual

### Características

**Destinatario:**
- Un solo atleta específico
- Seleccionado del roster del coach
- Exclusivo para ese atleta

**Sincronización:**
- ❌ No aplica
- Cambios solo afectan a ese atleta
- No hay notificación a otros (porque no hay otros)

**Visibilidad del Atleta:**
- Badge: "Plan Individual"
- Contenido personalizado
- No puede editar (solo ejecutar o saltar)

**Ejemplo:**
```
Coach crea: "María González - Recuperación Rodilla"
├── Solo María recibe el plan
├── Personalizado para ella
├── Adaptado a su lesión
└── Solo María y el coach lo ven

Coach edita → Solo María ve el cambio
```

### Planes Individuales: Siempre Pagos

**Regla importante:** Los planes individuales **NO pueden ser gratuitos**.

- Siempre tienen precio ($4.99-$49.99)
- El atleta debe pagar suscripción mensual
- No hay versión de prueba gratis

---

## 🆚 Tabla Comparativa Completa

| Aspecto | Plan Grupal | Plan Individual |
|---------|-------------|-----------------|
| **Destinatario** | Múltiples atletas | 1 atleta |
| **Sincronización** | ✅ Sí, en tiempo real | ❌ No |
| **Edición posterior** | Afecta a todos | Solo a ese atleta |
| **Personalización** | Genérica para objetivo | Máxima (condiciones individuales) |
| **Visibilidad** | Todo el grupo + coach | Coach + atleta exclusivo |
| **Comunicación** | Masiva o individual | Siempre privada |
| **Puede ser gratis** | ✅ Sí (limitado) | ❌ No, siempre pago |
| **Precio** | Fijo para todos | Fijado para ese atleta |
| **Badge** | "Plan Grupal - [Nombre]" | "Plan Individual" |
| **Uso ideal** | Eventos masivos, equipos | Lesiones, objetivos específicos |

---

## 💡 Casos de Uso

### Cuándo usar Plan Grupal

**✅ Escenarios recomendados:**
1. **Preparación para evento** - 50 atletas al Maratón de la Ciudad
2. **Equipo deportivo** - Club de running semanal
3. **Curso introductorio** - "Principiantes 10k" 
4. **Temporada completa** - Plan anual de triatlón
5. **Desafío comunitario** - "30 días de yoga"

**Ventajas:**
- Eficiencia: Un cambio, todos actualizan
- Comunidad: Atletas comparten experiencia
- Escala: Gestionar muchos atletas fácilmente
- Feedback masivo: Mensajes a todo el grupo

### Cuándo usar Plan Individual

**✅ Escenarios recomendados:**
1. **Recuperación de lesión** - Atleta con plan grupal + ajustes específicos
2. **Nivel diferente** - Principiante en grupo de avanzados
3. **Objetivo alternativo** - Atleta corre 42k mientras grupo corre 21k
4. **Seguimiento intensivo** - Atleta elite con atención 1-a-1
5. **Condiciones especiales** - Embarazo, enfermedad, horario atípico

**Ventajas:**
- Personalización total
- Privacidad completa
- Ajustes inmediatos según evolución
- Comunicación privada constante

---

## 🔄 Combinación de Ambos Tipos

Un atleta puede tener **ambos tipos simultáneamente**:

**Ejemplo - María:**
- **Plan Grupal** (Running): "Maratón CAF 42k" - Con 30 atletas
- **Plan Individual** (Fortalecimiento): "Recuperación rodilla" - Exclusivo para ella

**Ejemplo - Carlos:**
- **Plan Grupal** (Natación): "Aguas abiertas nivel 1" - Con 15 atletas
- **Plan Individual** (Nutrición): "Pérdida de grasa" - Exclusivo para él

**Vista en Calendario:**
```
MARTES:
🏊 06:00 AM - Natación (Plan Grupal) - Aguas abiertas
🏋️ 07:00 PM - Gimnasio (Plan Individual) - Fortalecimiento
```

---

## 🎛️ Configuración al Crear

### Flujo de Creación Grupal

Ver: [[Flujo 1 - Coach crea Plan Grupal]]

1. Seleccionar tipo: "Grupal"
2. Seleccionar/crear grupo de atletas
3. Configurar estructura del plan
4. Definir precio (o gratis con limitaciones)
5. Enviar a todos los miembros

### Flujo de Creación Individual

Ver: [[Flujo 2 - Coach crea Plan Individual]]

1. Seleccionar tipo: "Individual"
2. Seleccionar atleta específico del roster
3. Configurar estructura personalizada
4. Definir precio ($4.99-$49.99)
5. Enviar solo a ese atleta

---

## 📊 Métricas por Tipo

### Plan Grupal
- Total de miembros
- % de cumplimiento grupal
- Ritmo/distancia promedio del grupo
- Ranking interno (opcional)

### Plan Individual  
- Cumplimiento exclusivo de ese atleta
- Evolución personal vs histórico
- Comunicación privada

---

## 🔗 Navegación

**Anterior:** [[Estructura del Plan]]  
**Siguiente:** [[Clases de Plan - Entrenamiento]]  
**Relacionados:** [[Estructura del Plan]] | [[Flujo 1 - Coach crea Plan Grupal]] | [[Flujo 2 - Coach crea Plan Individual]] | [[Planes Gratuitos vs Pagos]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coach360 #planes #tipos #grupal #individual #sincronizacion*