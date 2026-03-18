# Coach360

Aplicación móvil marketplace P2P que conecta coaches deportivos con atletas para la gestión de planes de entrenamiento y nutrición. Modelo de negocio tipo OnlyFans aplicado al deporte.

## 🚀 Descripción

Coach360 democratiza el acceso al entrenamiento profesional permitiendo que cualquier persona pueda crear, compartir y monetizar planes de entrenamiento y nutrición deportiva, mientras otros pueden suscribirse y seguir estos planes de forma estructurada.

**Filosofía:** "Cualquiera puede crear, cualquiera puede aprender. El conocimiento deportivo es de todos."

## 📱 Características Principales

- **Cronómetro Nativo:** Temporizador integrado sin necesidad de relojes GPS caros
- **Calendario Unificado:** Vista semanal (Domingo a Sábado) de todos los planes activos
- **Sistema de Calificaciones:** Ratings 1-5 estrellas con comentarios para construir reputación
- **Multidisciplina:** Soporta Running, Triatlón, Ciclismo, Natación, CrossFit, Musculación y más
- **Evidencias y Seguimiento:** Fotos, videos y notas de sesiones completadas
- **Roles Fluidos:** Cualquier usuario puede ser creador y consumidor simultáneamente

## Stack Tecnológico

- **Framework:** Next.js 16 + React 19 + TypeScript
- **Estilos:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Base de datos:** PostgreSQL
- **ORM:** Drizzle ORM
- **Autenticación:** Better Auth
- **Almacenamiento:** MinIO (S3-compatible)
- **Gestor de paquetes:** pnpm

## Infraestructura

### Servicios Docker

```bash
# Iniciar todos los servicios
docker-compose up -d
```

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| PostgreSQL | 5446 | Base de datos principal |
| MinIO API | 9200 | Almacenamiento de archivos |
| MinIO Console | 9201 | Interfaz web de MinIO |
| pgAdmin | 8091 | Administración de PostgreSQL |

## 📋 Requisitos Previos

- Node.js 20+
- pnpm
- PostgreSQL
- MinIO (opcional para desarrollo local)

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd coach360

# Instalar dependencias (obligatorio usar pnpm)
pnpm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus configuraciones

# Generar migraciones de base de datos
pnpm db:generate

# Ejecutar migraciones
pnpm db:migrate

# Iniciar servidor de desarrollo
pnpm dev
```

## Scripts Disponibles

```bash
# Desarrollo
pnpm dev              # Iniciar servidor de desarrollo Next.js

# Build
pnpm build            # Build de producción
pnpm start            # Iniciar servidor de producción

# Linting
pnpm lint             # Ejecutar ESLint

# Base de datos
pnpm db:generate      # Generar migraciones Drizzle
pnpm db:migrate       # Ejecutar migraciones
pnpm db:studio        # Abrir Drizzle Studio

# Docker
docker-compose up -d  # Iniciar servicios
docker-compose down   # Detener servicios
```

## 🗄 Estructura del Proyecto

```
coach360/
├── app/                    # Next.js App Router
├── components/             # Componentes reutilizables
│   ├── ui/                # Componentes shadcn/ui (NO MODIFICAR)
│   └── custom/            # Componentes personalizados
├── lib/                    # Utilidades y helpers
├── types/                  # Definiciones de TypeScript
├── hooks/                  # Custom React hooks
├── services/               # Lógica de API/Backend
├── constants/              # Constantes del proyecto
└── obsidean/              # Documentación completa
```

## 🏗 Arquitectura de Datos

### Jerarquía de Planes
```
Plan (Raíz)
├── Week (Semana - 7 días: Dom a Sáb)
│   └── Day (Día específico)
│       └── Block (Bloque de actividades)
│           ├── TrainingBlockActivity (Entrenamiento)
│           └── NutritionBlockActivity (Nutrición)
```

### Tipos de Plan
- **Grupal:** Múltiples atletas, sincronizado en tiempo real
- **Individual:** Un atleta específico, personalizado

## 💰 Modelo de Monetización

- **Rango de Precios:** $4.99 - $49.99/mes
- **Comisión:** 20% para la app, 80% para el creador
- **Planes Gratuitos:** Disponibles solo para planes grupales (limitados a 2 semanas, 30 atletas máximo)
- **Pago Mínimo:** $50 USD para transferencia a creadores

## 🎨 Convenciones de Código

### Estilo
- **Indentación:** 2 espacios
- **Comillas:** Simples
- **Punto y coma:** Siempre
- **Trailing commas:** Siempre
- **Ancho máximo:** 120 caracteres

### Nomenclatura
- **Componentes:** PascalCase (`TrainingPlan.tsx`)
- **Funciones/Variables:** camelCase (`getWorkoutById`)
- **Tipos/Interfaces:** PascalCase (`IUser`, `TPlanType`)
- **Archivos:** kebab-case (`api-utils.ts`)

## 📚 Documentación

La documentación completa del proyecto se encuentra en el directorio `/obsidean/`:

- **00-ÍNDICES/** - Índices y mapas del proyecto
- **01-FUNDAMENTOS/** - Conceptos base y filosofía
- **02-ACTORES/** - Personas, roles y perfiles
- **03-PLANES/** - Estructura de planes y sesiones
- **04-FUNCIONALIDADES/** - Features y capacidades
- **05-MONETIZACIÓN/** - Modelo de negocio
- **06-FLUJOS/** - Flujos de usuario principales
- **07-ONBOARDING/** - Proceso de registro
- **08-DATABASE/** - Esquema de base de datos

## 🤝 Contribución

1. Fork el proyecto
2. Crea tu rama de feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es propietario. Todos los derechos reservados.

## 📞 Contacto

Para más información sobre el proyecto, consulta la documentación en `/obsidean/` o contacta al equipo de desarrollo.

---

**Última actualización:** 2026-03-15
