# Coach360 / CoachRun

Plataforma que conecta coaches deportivos con atletas. Modelo de negocio tipo OnlyFans aplicado al deporte.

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

## Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
├── components/             # Componentes reutilizables
├── lib/                    # Utilidades y helpers
├── db/                     # Esquemas y configuración de Drizzle
├── types/                  # Definiciones de TypeScript
├── hooks/                  # Custom React hooks
└── services/               # Lógica de API/Backend

obsidean/                   # Documentación completa (Obsidian)
├── 01-FUNDAMENTOS/         # Visión, modelo de negocio
├── 02-ACTORES/            # Coaches y Atletas
├── 03-PLANES/             # Estructura de planes
├── 04-FUNCIONALIDADES/    # Features principales
├── 05-MONETIZACIÓN/       # Precios y comisiones
├── 06-FLUJOS/             # Flujos de usuario
├── 07-ONBOARDING/         # Proceso de registro
└── 08-DATABASE/           # Esquema de base de datos
```

## Modelo de Negocio

- **Coaches** crean planes de entrenamiento/nutrición (Grupales o Individuales)
- **Atletas** se suscriben a planes y los ejecutan
- **Precios:** $4.99 - $49.99 USD mensuales (fijados por el coach)
- **Comisión:** 20% para la plataforma
- **Pago mínimo a coaches:** $50 USD

## Tipos de Planes

### Por Tipo
- **Grupal:** Múltiples atletas, sincronizado
- **Individual:** Un atleta, personalizado

### Por Clase
- **Entrenamiento:** Running, CrossFit, Ciclismo, etc.
- **Nutrición:** Planes alimenticios con macronutrientes

## Estructura Jerárquica

```
Plan
├── Week (1-N)
    ├── Day (Domingo-Sábado)
        ├── Block (Calentamiento, Trabajo, Vuelta a la calma)
            └── Activity (Ejercicios, comidas, etc.)
```

## Características Principales

- **Cronómetro Nativo:** Para atletas sin reloj GPS
- **Calendario Unificado:** Vista consolidada de todos los planes
- **Sistema de Calificaciones:** Rating 1-5 estrellas para planes
- **Verificación de Coaches:** Proceso de validación de identidad

## Configuración de Desarrollo

### Variables de Entorno

El archivo `.env` ya está configurado con valores de desarrollo:

```env
# Base de datos
DATABASE_URL=postgresql://coach360:123456789@localhost:5446/coach360

# Better Auth
BETTER_AUTH_URL=http://localhost:3000

# MinIO
MINIO_ENDPOINT=bucket
MINIO_PORT=9000
MINIO_BUCKET_NAME=coach360-uploads
```

### Primeros Pasos

1. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

2. **Iniciar servicios Docker:**
   ```bash
   docker-compose up -d
   ```

3. **Generar y ejecutar migraciones:**
   ```bash
   pnpm db:generate
   pnpm db:migrate
   ```

4. **Iniciar servidor de desarrollo:**
   ```bash
   pnpm dev
   ```

5. **Abrir en navegador:** http://localhost:3000

## Documentación

La documentación completa del proyecto está en el directorio `/obsidean/` en formato Markdown compatible con Obsidian.

- **Índice:** `obsidean/00-ÍNDICES/ÍNDICE - CoachRun.md`
- **Fundamentos:** `obsidean/01-FUNDAMENTOS/`
- **Database Schema:** `obsidean/08-DATABASE/00-INDICE-Entidades.md`

## Convenciones

- **Gestor de paquetes:** Siempre usar `pnpm`
- **Componentes UI:** Usar shadcn/ui (`npx shadcn add [componente]`)
- **Estilos:** Tailwind CSS con clases utilitarias
- **Base de datos:** Drizzle ORM con PostgreSQL
- **TipoScript:** Modo estricto habilitado

## Licencia

Privado - Coach360
