---
title: Campos de Coach - Base de Datos
description: Definición completa de campos y tipos de datos para la entidad Coach
tags: [coachrun, database, coach, schema, fields]
date: 2024-03-15
---

# Campos de Coach

> [!info] Entidad Coach
> Representa a un creador de contenido deportivo que monetiza su expertise mediante planes de entrenamiento y nutrición.

## Identificación

> [!note] Datos Obligatorios
> Todos los campos de identificación son requeridos para el registro.

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único del coach | `550e8400-e29b-41d4-a716-446655440001` |
| `email` | String | Correo electrónico único para login | `carlos@coach.com` |
| `phone` | String | Número de teléfono de contacto | `+56 9 9876 5432` |
| `fullName` | String | Nombre completo del coach | `Carlos Rodríguez` |
| `username` | String | Nombre de usuario único | `coach_carlos` |
| `dateOfBirth` | Date | Fecha de nacimiento | `1985-08-20` |

## Perfil

> [!tip] Datos Opcionales
> El coach puede completar su perfil después del registro.

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `bio` | Text | Biografía profesional | `Entrenador certificado...` |
| `avatarUrl` | String | URL de la foto de perfil | `/uploads/coaches/carlos_001.jpg` |
| `city` | String | Ciudad de residencia | `Santiago` |
| `country` | String | País de residencia | `Chile` |

## Verificación y Especialidades

> [!warning] Requiere Verificación
> Los campos de especialidad son visibles públicamente solo después de la verificación.

| Campo | Tipo | Descripción | Valores |
|-------|------|-------------|---------|
| `verificationStatus` | Enum | Estado de verificación de identidad | `verified`, `pending`, `unverified` |
| `specializations` | Array | Lista de especialidades deportivas | `["running", "crossfit", "nutrition"]` |
| `certifications` | Array | Certificaciones deportivas | `["NSCA-CPT", "ISSA Nutrition"]` |

## Redes Sociales

> [!important] Entidad Relacionada
> Las redes sociales del coach están en una entidad separada. Ver [[CoachSocialNetwork-DB-Fields|Campos de Redes Sociales del Coach]].

> [!note] Ventajas de esta estructura
> - Un coach puede tener múltiples cuentas del mismo tipo
> - Fácil agregar nuevas redes sin modificar el schema
> - Mejor mantenibilidad y escalabilidad

**Relación:** 1 Coach → N Redes Sociales

## Relaciones

> [!important] Relaciones Clave
> El coach se relaciona con otras entidades del sistema.

- **[[Atleta]]** - Gestiona atletas suscritos a sus planes
- **[[Plan-DB-Fields\|Plan]]** - Planes creados por el coach (entrenamiento/nutrición)
- **[[TrainingActivity-DB-Fields\|TrainingActivity]]** - Catálogo de ejercicios del coach
- **[[NutritionActivity-DB-Fields\|NutritionActivity]]** - Catálogo de alimentos del coach
- **[[CoachSocialNetwork-DB-Fields\|CoachSocialNetwork]]** - Redes sociales del coach

## Planes del Coach

> [!info] Jerarquía de Planes
> El coach crea planes que pueden ser de entrenamiento o nutrición:
>
> ```
> Coach
> └── Plan (Core)
>     ├── TrainingPlan → TrainingActivity → TrainingBlockActivity
>     └── NutritionPlan → NutritionActivity → NutritionBlockActivity
> ```

## Vista de Base de Datos

![[Coaches.base]]

## Ejemplo de Registro

```yaml
id: "550e8400-e29b-41d4-a716-446655440001"
email: "carlos@coach.com"
phone: "+56 9 9876 5432"
fullName: "Carlos Rodríguez"
username: "coach_carlos"
dateOfBirth: "1985-08-20"
bio: "Entrenador certificado especializado en running y nutrición deportiva"
avatarUrl: "/uploads/coaches/carlos_001.jpg"
city: "Santiago"
country: "Chile"
verificationStatus: "verified"
specializations:
  - "running"
  - "marathon"
  - "nutrition"
certifications:
  - "NSCA-CPT"
  - "Precision Nutrition L1"
```

---

> [!faq] ¿Necesitas más información?
> Consulta la documentación completa en [[Coach]] para ver funcionalidades, flujos y estrategias de monetización.
> 
> Para las redes sociales, visita [[CoachSocialNetwork-DB-Fields|Base de Datos de Redes Sociales]].

*Última actualización: 2024-03-15*
