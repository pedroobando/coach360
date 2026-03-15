# CoachRun - Instrucciones para Agentes de IA

## Sobre el Proyecto
CoachRun es una aplicación móvil que conecta coaches deportivos con atletas para la gestión de planes de entrenamiento y nutrición. Modelo de negocio tipo OnlyFans aplicado al deporte.

## Stack Tecnológico
- **Framework:** Next.js (App Router)
- **Lenguaje:** TypeScript
- **Gestor de Paquetes:** pnpm (obligatorio)
- **UI Components:** shadcn/ui (https://ui.shadcn.com)
- **Estilos:** Tailwind CSS (requerido por shadcn)
- **Base de datos:** PostgreSQL
- **ORM:** Drizzle ORM
- **Autenticación:** Better Auth
- **Almacenamiento:** MinIO (S3-compatible)

## Gestor de Paquetes

### Usar pnpm Obligatoriamente
**Este proyecto usa `pnpm` como gestor de paquetes exclusivo.**

#### Comandos Básicos
```bash
# Instalar dependencias
pnpm install

# Instalar paquete
pnpm add [paquete]

# Instalar dependencia de desarrollo
pnpm add -D [paquete]

# Ejecutar scripts
pnpm dev          # Iniciar servidor de desarrollo
pnpm build        # Build de producción
pnpm lint         # Ejecutar linter
pnpm db:generate  # Generar migraciones Drizzle
pnpm db:migrate   # Ejecutar migraciones
pnpm db:studio    # Abrir Drizzle Studio
```

#### Instalación de Componentes shadcn/ui con pnpm
```bash
# Usar npx para shadcn (recomendado por shadcn)
npx shadcn add [componente]

# O con pnpm dlx
pnpm dlx shadcn add [componente]
```

#### Por qué pnpm
- **Velocidad:** Instalaciones más rápidas que npm/yarn
- **Eficiencia:** Ahorro de espacio en disco (node_modules compartidos)
- **Consistencia:** Lockfile estricto (`pnpm-lock.yaml`)
- **Compatibilidad:** Soporte completo para workspaces y monorepos

**IMPORTANTE:** No usar `npm` ni `yarn` en este proyecto. Siempre `pnpm`.

## Convenciones de Código

### Estilo (basado en .prettierrc)
- **Indentación:** 2 espacios
- **Comillas:** Simples (singleQuote: true)
- **Punto y coma:** Siempre (semi: true)
- **Trailing commas:** Siempre (trailingComma: "all")
- **Ancho máximo:** 120 caracteres
- **Espacios en brackets:** Sí (bracketSpacing: true)
- **Paréntesis en arrow functions:** Siempre (arrowParens: "always")

### TypeScript
- Usa tipos estrictos (strict: true)
- Evita `any` - usa `unknown` si es necesario
- Define interfaces para props de componentes
- Usa enums para valores fijos (días, estados, etc.)

### Nomenclatura
- **Componentes:** PascalCase (ej: `TrainingPlan.tsx`)
- **Funciones/variables:** camelCase (ej: `getWorkoutById`)
- **Constantes:** UPPER_SNAKE_CASE para globales
- **Tipos/Interfaces:** PascalCase con prefijo descriptivo (ej: `IUser`, `TPlanType`)
- **Archivos:** kebab-case para no-componentes (ej: `api-utils.ts`)

### Estructura de Archivos Sugerida
```
src/
├── app/                    # Next.js App Router
├── components/             # Componentes reutilizables
├── lib/                    # Utilidades y helpers
├── types/                  # Definiciones de TypeScript
├── hooks/                  # Custom React hooks
├── services/               # Lógica de API/Backend
└── constants/              # Constantes del proyecto
```

## Convenciones de shadcn/ui

### Instalación de Componentes
- Usa siempre el CLI: `npx shadcn add [componente]`
- NO copies manualmente componentes de la documentación
- Los componentes se instalan en: `components/ui/`

### Estructura de Componentes
```
components/
├── ui/                   # Componentes de shadcn/ui (NO MODIFICAR DIRECTAMENTE)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   └── ...
└── custom/               # Componentes personalizados del proyecto
    ├── training/
    ├── nutrition/
    └── ...
```

### Personalización
- Modifica estilos en `tailwind.config.ts`, NO en los componentes de shadcn
- Usa las variantes de componentes cuando estén disponibles
- Para cambios específicos, crea wrappers en `components/custom/`

### Componentes Recomendados para CoachRun
- `button` - Acciones principales
- `card` - Tarjetas de planes y sesiones
- `input` - Formularios
- `calendar` - Selector de fechas
- `tabs` - Navegación entre vistas
- `dialog` - Modales de confirmación
- `select` - Dropdowns
- `slider` - Rating RPE (1-10)

## MCP Server - shadcn/ui

OpenCode está configurado con el MCP server de shadcn/ui para facilitar el desarrollo:

### Comandos Disponibles
- Buscar componentes: Consulta documentación de componentes específicos
- Ver ejemplos: Accede a ejemplos de uso de componentes
- Explorar el registro: Encuentra nuevos componentes disponibles

### Uso Recomendado
Antes de implementar cualquier componente UI, consulta el MCP para:
1. Verificar que el componente existe en shadcn/ui
2. Obtener la sintaxis correcta de instalación
3. Ver ejemplos de implementación
4. Conocer props y variantes disponibles

## Reglas Específicas del Dominio

### Terminología Deportiva (SIEMPRE usar estos términos)
- **Plan:** Conjunto de semanas de entrenamiento/nutrición
- **Sesión:** Entrenamiento o comida de un día específico
- **Bloque:** Sección de una sesión (Calentamiento, Trabajo, Vuelta a la calma)
- **AMRAP:** As Many Rounds As Possible
- **EMOM:** Every Minute On the Minute
- **RPE:** Rating of Perceived Exertion (1-10)
- **WOD:** Workout of the Day
- **Taper:** Reducción de volumen pre-competencia

### Estructura de Datos (JSON)
- Semana: Domingo a Sábado (7 días)
- Moneda: USD (conversión local solo para display)
- Comisión plataforma: 20%
- Pago mínimo a coaches: $50 USD

### Tipos de Plan
- **Grupal:** Múltiples atletas, sincronizado
- **Individual:** Un atleta, personalizado
- **Entrenamiento:** Bloques deportivos
- **Nutrición:** Comidas y macronutrientes

### Disciplinas Soportadas
Running, Triatlón, Ciclismo, Natación, Fuerza, Nutrición, Flexibilidad, Deportes de combate

## Mejores Prácticas

### Seguridad
- Nunca expongas API keys en el código
- Valida todos los inputs del usuario
- Usa variables de entorno para secrets

### Performance
- Usa React.memo para componentes pesados
- Implementa lazy loading donde aplique
- Optimiza imágenes con next/image

### UI/UX con shadcn
- Mobile-first (la app es principalmente móvil)
- Usa el sistema de diseño de shadcn (espaciado, colores, tipografía)
- Mantén consistencia con las variantes de componentes (default, destructive, outline, etc.)
- Los iconos deben ser de `lucide-react` (incluido con shadcn)

### Testing
- Escribe tests para lógica de negocio crítica
- Usa nombres descriptivos en tests

## Restricciones
- NO uses var, usa const/let
- NO dejes console.log en producción
- NO hagas llamadas a API directamente en componentes, usa servicios
- NO uses any en TypeScript

## Flujos Importantes a Implementar
1. Coach crea Plan Grupal
2. Coach crea Plan Individual
3. Atleta ejecuta Sesión (con cronómetro nativo)
4. Coach revisa Semana
5. Sistema de calificaciones (1-5 estrellas)

## Recursos
- Documentación completa en: `/obsidean/`
- Configuración de Prettier: `/.prettierrc`
- shadcn/ui: https://ui.shadcn.com

## Reglas de Comportamiento del Agente

### Búsqueda Automática de Skills
**REGLA CRÍTICA:** Cuando el usuario solicite buscar skills (ej: "busca un skill para X", "necesito un skill de Y", "encuentra skills sobre Z"), DEBES usar el skill `find-skills` **INMEDIATAMENTE** sin pedir confirmación ni hacer preguntas adicionales.

**NO hagas:**
- "¿Quieres que busque skills?"
- "¿Te gustaría que busque un skill para...?"
- "Puedo buscar skills si quieres"

**SÍ haz:**
- Ejecutar directamente: `npx skills find [término]`
- Mostrar los resultados encontrados
- Ofrecer instalar el skill seleccionado

Esta regla aplica para cualquier variación como: "busca", "búscame", "encuentra", "necesito un skill", etc.

### Optimización de Tokens en Skills
**REGLA DE EFICIENCIA:** Para operaciones de búsqueda e instalación de skills, **DEBES** usar un subagente o el modelo pequeño (`small_model`) en lugar de ejecutar los comandos directamente.

**Operaciones delegables:**
- Búsquedas con `npx skills find [término]`
- Instalaciones con `npx skills add [skill]`
- Verificación de updates con `npx skills check`

**Motivo:** Estas operaciones consumen tokens innecesariamente en el modelo principal cuando pueden ejecutarse eficientemente con un agente especializado o modelo ligero.

### Uso de small_model para Comandos Bash
**REGLA OBLIGATORIA:** Para **TODOS** los comandos bash (instalación de paquetes, ejecución de scripts, operaciones de CLI, etc.), **DEBES** usar el modelo pequeño (`small_model`) en lugar del modelo principal.

**Operaciones que requieren small_model:**
- Instalación de dependencias: `pnpm install`, `pnpm add [paquete]`
- Ejecución de scripts: `pnpm dev`, `pnpm build`, `pnpm db:generate`
- Comandos de CLI: `npx shadcn add`, `npx create-next-app`
- Operaciones de Git: `git init`, `git add`, `git commit`
- Cualquier otro comando bash

**NO hagas:**
- Ejecutar comandos bash directamente con el modelo principal
- Usar bash tool sin especificar small_model

**SÍ haz:**
- Usar `small_model` para TODAS las operaciones bash
- Esto optimiza el uso de tokens y mejora la eficiencia

**Ejemplo:**
```bash
# CORRECTO: Usar small_model
pnpm install  # Ejecutado con small_model

# INCORRECTO: Usar modelo principal
# bash({ command: "pnpm install" }) sin especificar small_model
```

---

## Fecha Actual para Documentación

### Fecha del Sistema
**Fecha actual:** 2026-03-15

> [!important] Uso en Documentación Obsidian
> Al crear o modificar archivos .md en `/obsidean/`, utiliza esta fecha en los siguientes campos:

### Campos de Fecha

| Campo | Formato | Ejemplo | Uso |
|-------|---------|---------|-----|
| `date` | YYYY-MM-DD | `2026-03-15` | Frontmatter - fecha de creación |
| `createdAt` | ISO 8601 | `2026-03-15T10:30:00Z` | Metadatos técnicos |
| `updatedAt` | ISO 8601 | `2026-03-15T14:20:00Z` | Última modificación |
| `fecha-creacion` | YYYY-MM-DD | `2026-03-15` | Alternativa en español |

### Reglas de Fecha

1. **Fecha fija durante la sesión:** Usa `2026-03-15` para todos los archivos creados/modificados en esta sesión
2. **Nuevos archivos:** Usa `date: 2026-03-15` en el frontmatter
3. **Archivos existentes:** Actualiza solo `updatedAt` o el pie de página (`*Última actualización: 2026-03-15*`)
4. **Formato obligatorio:** ISO 8601 (YYYY-MM-DD) para fechas, con Z (UTC) para timestamps

### Ejemplo de Frontmatter

```yaml
---
title: Mi Entidad
description: Descripción de la entidad
tags: [coachrun, database, entidad]
date: 2026-03-15
---

# Mi Entidad

Contenido del documento...

---

*Última actualización: 2026-03-15*
```

### Nota
> Esta fecha debe ser actualizada manualmente al inicio de cada sesión de trabajo si el día ha cambiado.
