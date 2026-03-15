---
title: Campos de Atleta - Base de Datos
description: Definición completa de campos y tipos de datos para la entidad Atleta
tags: [coachrun, database, atleta, schema, fields]
date: 2024-03-15
---

# Campos de Atleta

> [!info] Entidad Atleta
> Representa a un deportista suscriptor que recibe y ejecuta planes de entrenamiento y nutrición.

## Identificación

> [!note] Datos Obligatorios
> Todos los campos de identificación son requeridos para el registro.

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único del atleta | `550e8400-e29b-41d4-a716-446655440000` |
| `email` | String | Correo electrónico único para login | `maria@email.com` |
| `phone` | String | Número de teléfono de contacto | `+56 9 1234 5678` |
| `fullName` | String | Nombre completo del atleta | `María González` |
| `username` | String | Nombre de usuario único | `maria_runner` |
| `dateOfBirth` | Date | Fecha de nacimiento | `1990-05-15` |

## Perfil

> [!tip] Datos Opcionales
> El atleta puede completar su perfil después del registro.

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `bio` | Text | Biografía o descripción personal | `Corredora amateur...` |
| `avatarUrl` | String | URL de la foto de perfil | `/uploads/avatar_123.jpg` |
| `city` | String | Ciudad de residencia | `Santiago` |
| `country` | String | País de residencia | `Chile` |

## Relaciones

> [!important] Relaciones Clave
> El atleta se relaciona con otras entidades del sistema.

- **[[Coach]]** - Recibe planes de uno o múltiples coaches
- **[[Plan-DB-Fields\|Plan]]** - Planes a los que está suscrito
- **[[TrainingBlockActivity-DB-Fields\|TrainingBlockActivity]]** - Ejecución de actividades de entrenamiento
- **[[NutritionBlockActivity-DB-Fields\|NutritionBlockActivity]]** - Registro de actividades de nutrición

## Suscripción a Planes

> [!info] Tipos de Suscripción
> El atleta puede estar suscrito a:
>
> ```
> Plan (Core) - planType: group | individual
> ├── planCategory: training
> │   └── Week → Day → Block → TrainingBlockActivity
> └── planCategory: nutrition
>     └── Week → Day → Block → NutritionBlockActivity
> ```

## Vista de Base de Datos

![[Atletas.base]]

## Ejemplo de Registro

```yaml
id: "550e8400-e29b-41d4-a716-446655440000"
email: "maria@email.com"
phone: "+56 9 1234 5678"
fullName: "María González"
username: "maria_runner"
dateOfBirth: "1990-05-15"
bio: "Corredora amateur preparando mi primera maratón"
avatarUrl: "/uploads/avatars/maria_001.jpg"
city: "Santiago"
country: "Chile"
```

---

> [!faq] ¿Necesitas más información?
> Consulta la documentación completa en [[Atleta]] para ver funcionalidades y flujos.

*Última actualización: 2024-03-15*
