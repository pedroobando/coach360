---
tags: [coachrun, indice, master, documentacion, proyecto]
fecha-creacion: 2024-03-12
version: 1.0
estado: completado
---

# ÍNDICE MASTER - CoachRun

> **CoachRun** - La aplicación que conecta coaches con atletas
> 
> "El coach es el creador, la app es su plataforma. El atleta ejecuta, evoluciona y califica."

---

## 🎯 Idea Central

CoachRun es una aplicación móvil tipo [[Modelo OnlyFans]] donde coaches de diferentes disciplinas deportivas crean y venden planes de entrenamiento y nutrición a atletas.

Los [[Coach|coaches]] pueden especializarse en múltiples áreas y los [[Atleta|atletas]] pueden suscribirse a planes de uno o varios coaches simultáneamente.

---

## 📚 Estructura del Vault

```
COACHRUN/
├── 00-ÍNDICES/
│   └── ÍNDICE - CoachRun.md (este archivo)
├── 01-FUNDAMENTOS/
│   ├── 00 - Idea Principal y Concepto.md
│   ├── 01 - Problema que Resuelve.md
│   ├── 02 - Modelo de Negocio.md
│   └── 99 - Glosario.md
├── 02-ACTORES/
│   ├── Coach.md
│   └── Atleta.md
├── 03-PLANES/
│   ├── Estructura del Plan.md
│   ├── Tipos de Plan - Grupal vs Individual.md
│   ├── Clases de Plan - Entrenamiento.md
│   ├── Clases de Plan - Nutrición.md
│   ├── Disciplinas y Especialidades.md
│   └── Unidades de Medida.md
├── 04-FUNCIONALIDADES/
│   ├── Cronómetro Nativo.md
│   ├── Calendario Unificado.md
│   └── Sistema de Calificaciones.md
├── 05-MONETIZACIÓN/
│   ├── Precios y Comisiones.md
│   └── Planes Gratuitos vs Pagos.md
├── 06-FLUJOS/
│   ├── Flujo 1 - Coach crea Plan Grupal.md
│   ├── Flujo 2 - Coach crea Plan Individual.md
│   ├── Flujo 3 - Atleta ejecuta Sesión.md
│   ├── Flujo 4 - Coach revisa Semana.md
│   └── Flujo 5 - Coach revisión Diaria.md
└── 07-ONBOARDING/
    └── Perfil y Verificación del Coach.md
```

---

## 🗺️ Mapa de Navegación

### Fundamentos del Proyecto
- [[00 - Idea Principal y Concepto]] - Visión y propuesta de valor
- [[01 - Problema que Resuelve]] - Por qué existe CoachRun
- [[02 - Modelo de Negocio]] - Cómo funciona OnlyFans aplicado a deportes

### Actores del Sistema
- [[Coach]] - Creador de planes, perfil público, verificación
- [[Atleta]] - Suscriptor, ejecutor de planes, calificador

### Planes (Core del Negocio)
- [[Estructura del Plan]] - Campos, duración, semana (Dom-Sáb)
- [[Tipos de Plan - Grupal vs Individual]] - Sincronización y destinatarios
- [[Clases de Plan - Entrenamiento]] - Running, Crossfit, Musculación, etc.
- [[Clases de Plan - Nutrición]] - Alimentación según objetivos
- [[Disciplinas y Especialidades]] - Lista completa de deportes soportados
- [[Unidades de Medida]] - Variables configurables por disciplina

### Funcionalidades Clave
- [[Cronómetro Nativo]] - Temporización sin GPS externo
- [[Calendario Unificado]] - Vista de todos los planes por día
- [[Sistema de Calificaciones]] - Estrellas 1-5 por parte de atletas

### Monetización
- [[Precios y Comisiones]] - $4.99-$49.99, 20% comisión app
- [[Planes Gratuitos vs Pagos]] - Limitaciones de planes gratis

### Flujos de Uso
- [[Flujo 1 - Coach crea Plan Grupal]] - Envío masivo sincronizado
- [[Flujo 2 - Coach crea Plan Individual]] - Personalización 1-a-1
- [[Flujo 3 - Atleta ejecuta Sesión]] - Ejecución con cronómetro
- [[Flujo 4 - Coach revisa Semana]] - Análisis semanal profundo
- [[Flujo 5 - Coach revisión Diaria]] - Seguimiento continuo

### Onboarding
- [[Perfil y Verificación del Coach]] - Registro, verificación, pagos

---

## 🔗 Relaciones Clave

```mermaid
Coach → crea → Plan → suscrito por → Atleta
Atleta → califica → Plan → con → Estrellas (1-5)
Plan → puede ser → Entrenamiento o Nutrición
Plan → tiene tipo → Grupal (sync) o Individual
Atleta → ve en → Calendario Unificado
Atleta → usa → Cronómetro Nativo
```

---

## 🏷️ Etiquetas Principales

#coachrun #coach #atleta #plan-entrenamiento #plan-nutricion #plan-grupal #plan-individual #monetizacion #flujo #funcionalidad

---

## ✅ Checklist de Documentación

- [x] Fundamentos del proyecto
- [x] Actores definidos
- [x] Estructura de planes
- [x] Disciplinas deportivas
- [x] Modelo de monetización
- [x] Funcionalidades core
- [x] Flujos de uso
- [x] Onboarding de coaches

---

*Última actualización: 2024-03-12*  
*Versión: 1.0*  
*Estado: Documentación completa*

[[00 - Idea Principal y Concepto]] | [[Coach]] | [[Atleta]] | [[Estructura del Plan]]
