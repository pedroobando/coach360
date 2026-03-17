---
date: 2026-03-15
tags: [coach360, persona, redes-sociales, perfil, visibilidad]
fecha-creacion: 2026-03-15
version: 2.0
---

# Redes Sociales

> **"Conecta tu presencia digital. Muestra quién eres más allá de Coach360."**

---

## 🎯 Propósito

Las redes sociales permiten a las personas:

- 📱 Mostrar su presencia digital profesional
- 🔗 Conectar con suscriptores en otras plataformas
- 📸 Compartir contenido complementario (Instagram, YouTube)
- 🌐 Dirigir tráfico a su sitio web personal
- 💼 Mostrar perfil profesional (LinkedIn)

---

## 📋 Tipos de Redes Soportadas

| Tipo | Descripción | Uso Típico |
|------|-------------|------------|
| **instagram** | Perfil de Instagram | Fotos de entrenamientos, stories |
| **facebook** | Página o perfil de Facebook | Comunidad, grupos |
| **youtube** | Canal de YouTube | Videos de ejercicios, tutoriales |
| **twitter** / **x** | Perfil de Twitter/X | Tips rápidos, motivación |
| **tiktok** | Cuenta de TikTok | Videos cortos de ejercicios |
| **linkedin** | Perfil profesional | Credibilidad profesional |
| **website** | Sitio web personal | Portafolio, blog personal |
| **other** | Otros enlaces | Cualquier otro enlace relevante |

---

## 🔗 Estructura de Datos

### Campos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **personId** | UUID | FK a la persona |
| **type** | ENUM | Tipo de red social |
| **socialNetworkName** | VARCHAR(100) | Nombre descriptivo |
| **socialNetworkUrl** | VARCHAR(500) | URL completa |

---

### Base de Datos: `person_social_networks`

```sql
CREATE TABLE "person_social_networks" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "person_id" uuid NOT NULL REFERENCES "persons"("id") ON DELETE CASCADE,
    "type" social_network_type NOT NULL,
    "social_network_name" varchar(100) NOT NULL,
    "social_network_url" varchar(500) NOT NULL
);

-- Índices
CREATE INDEX "person_social_networks_person_id_idx" 
    ON "person_social_networks"("person_id");
CREATE INDEX "person_social_networks_type_idx" 
    ON "person_social_networks"("type");
```

---

## 💡 Ejemplos de Uso

### Perfil Completo de Redes
**Carlos** - Creador de planes de CrossFit

```yaml
Redes Sociales:
  - type: instagram
    name: "@carlos_crossfit"
    url: "https://instagram.com/carlos_crossfit"
  
  - type: youtube
    name: "Carlos CrossFit Channel"
    url: "https://youtube.com/carloscrossfit"
  
  - type: website
    name: "Sitio Web Personal"
    url: "https://carloscrossfit.com"
  
  - type: linkedin
    name: "Carlos Rodríguez"
    url: "https://linkedin.com/in/carlosrodriguez"
```

**Visualización en Perfil:**
```
┌─────────────────────────────────────┐
│  👤 Carlos Rodríguez                │
│  📍 Santiago, Chile                 │
│                                     │
│  🔗 Redes Sociales                  │
│  ├── 📸 Instagram                   │
│  ├── 🎥 YouTube                     │
│  ├── 🌐 Sitio Web                   │
│  └── 💼 LinkedIn                    │
└─────────────────────────────────────┘
```

---

### Solo Redes Esenciales
**María** - Creadora de planes de nutrición

```yaml
Redes Sociales:
  - type: instagram
    name: "@nutricion.maria"
    url: "https://instagram.com/nutricion.maria"
```

---

## 📊 Recomendaciones por Tipo de Creador

### Creadores de Entrenamiento Físico
**Recomendado:**
- ✅ Instagram (fotos/videos de ejercicios)
- ✅ YouTube (tutoriales)
- ✅ TikTok (tips rápidos)
- ✅ Sitio web (portafolio)

### Creadores de Nutrición
**Recomendado:**
- ✅ Instagram (comidas, recetas)
- ✅ YouTube (meal prep)
- ✅ LinkedIn (credibilidad profesional)
- ✅ Sitio web (blog)

### Creadores de Running/Ciclismo
**Recomendado:**
- ✅ Instagram (rutas, entrenamientos)
- ✅ Strava (vincular perfil)
- ✅ YouTube (vlogs)
- ✅ Sitio web (calendario de carreras)

---

## 🔒 Privacidad

### Datos Públicos
- ✅ Tipo de red social
- ✅ Nombre descriptivo
- ✅ URL completa

### Consideraciones
- La persona decide qué redes mostrar
- Puede agregar o quitar redes en cualquier momento
- No se muestran métricas de las redes (seguidores, etc.)

---

## 🔗 Navegación

**Anterior:** [[Certificaciones-y-Especializaciones]]  
**Siguiente:** [[Estructura del Plan]]  
**Relacionados:** 
- [[Persona]] - Definición del actor
- [[Perfil y Verificación del Coach]] - Configuración completa del perfil

---

*Fecha de creación: 2026-03-15*  
*Última actualización: 2026-03-15*
*Versión: 2.0*  
*Tags: #coach360 #redes-sociales #perfil #visibilidad #social-media*
