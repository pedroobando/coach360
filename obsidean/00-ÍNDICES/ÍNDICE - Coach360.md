---
date: 2026-03-15
tags: [coach360, indice, master, documentacion, proyecto]
fecha-creacion: 2026-03-15
version: 1.0
estado: completado
---

# ÍNDICE MASTER - Coach360

> **Coach360** - La aplicación que conecta personas a través de planes deportivos
> 
> "Cualquiera puede crear, cualquiera puede aprender. El conocimiento deportivo es de todos."

---

## 🎯 Idea Central

Coach360 es una aplicación web que puede correr en el móvil, es un marketplace donde personas de diferentes disciplinas deportivas crean y comparten planes de entrenamiento y nutrición.

Las [[Persona|personas]] pueden crear planes para compartir su conocimiento, y también suscribirse a planes creados por otras personas simultáneamente. No existen roles fijos: cualquiera puede ser creador y consumidor.

---

## 📚 Estructura del Vault

```
COACH360/
├── 00-ÍNDICES/
│   └── ÍNDICE - Coach360.md (este archivo)
├── 01-FUNDAMENTOS/
│   ├── 00 - Idea Principal y Concepto.md
│   ├── 01 - Problema que Resuelve.md
│   ├── 02 - Modelo de Negocio.md
│   └── 99 - Glosario.md
├── 02-ACTORES/
│   ├── Persona.md
│   ├── Certificaciones-y-Especializaciones.md
│   └── Redes-Sociales.md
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
- [[01 - Problema que Resuelve]] - Por qué existe Coach360
- [[02 - Modelo de Negocio]] - Cómo funciona OnlyFans aplicado a deportes

### Actores del Sistema
- [[Persona]] - Usuario registrado que puede crear y consumir planes
- [[Certificaciones-y-Especializaciones]] - Credenciales deportivas opcionales
- [[Redes-Sociales]] - Perfiles sociales de la persona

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
- [[Flujo 1 - Coach crea Plan Grupal]] - Creación de plan compartido
- [[Flujo 2 - Coach crea Plan Individual]] - Creación de plan personalizado
- [[Flujo 3 - Atleta ejecuta Sesión]] - Ejecución de plan suscrito
- [[Flujo 4 - Coach revisa Semana]] - Análisis semanal de suscriptores
- [[Flujo 5 - Coach revisión Diaria]] - Seguimiento diario continuo

### Onboarding
- [[Perfil y Verificación del Coach]] - Registro, verificación opcional, pagos

---

## 🔗 Relaciones Clave

```mermaid
Persona → crea → Plan → suscrito por → Persona
Persona → califica → Plan → con → Estrellas (1-5)
Plan → puede ser → Entrenamiento o Nutrición
Plan → tiene tipo → Grupal (sync) o Individual
Persona → ve en → Calendario Unificado
Persona → usa → Cronómetro Nativo
```

---

## 🏷️ Etiquetas Principales

#coach360 #persona #marketplace #plan-entrenamiento #plan-nutricion #plan-grupal #plan-individual #monetizacion #flujo #funcionalidad #creador #consumidor

---

## ✅ Checklist de Documentación

- [x] Fundamentos del proyecto
- [x] Modelo de personas (marketplace)
- [x] Estructura de planes
- [x] Disciplinas deportivas
- [x] Modelo de monetización
- [x] Funcionalidades core
- [x] Flujos de uso
- [x] Onboarding de personas

---

*Última actualización: 2026-03-15*  
*Versión: 2.0*  
*Estado: Documentación actualizada - Modelo Marketplace*

[[00 - Idea Principal y Concepto]] | [[Persona]] | [[Estructura del Plan]] | [[Certificaciones-y-Especializaciones]]
