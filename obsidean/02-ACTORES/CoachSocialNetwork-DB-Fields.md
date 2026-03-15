---
title: Campos de Redes Sociales del Coach
description: Definición completa de campos para la entidad CoachSocialNetwork - redes sociales del coach
tags: [coachrun, database, coach, social-network, schema, fields]
date: 2024-03-15
---

# Campos de CoachSocialNetwork

> [!info] Entidad CoachSocialNetwork
> Almacena las redes sociales asociadas a un coach. Un coach puede tener múltiples redes sociales configuradas.

> [!note] Relación
> **Coach (1) → (N) CoachSocialNetwork**
> 
> Un coach puede tener varias redes sociales, pero cada red pertenece a un solo coach.

## Campos

| Campo | Tipo | Descripción | Ejemplo |
|-------|------|-------------|---------|
| `id` | UUID | Identificador único de la red social | `550e8400-e29b-41d4-a716-446655440010` |
| `coachId` | UUID | ID del coach propietario (FK) | `550e8400-e29b-41d4-a716-446655440001` |
| `socialNetworkName` | String | Nombre personalizado de la red | `Mi Instagram Oficial` |
| `type` | Enum | Tipo de red social | `instagram`, `facebook`, `youtube`, `twitter`, `website`, `tiktok`, `linkedin`, `other` |
| `socialNetworkUrl` | String | URL completa de la red social | `https://instagram.com/coach_carlos` |

## Tipos de Red Social (Enum)

> [!tip] Tipos Soportados
> 
| Valor | Descripción | Icono Sugerido |
|-------|-------------|----------------|
| `instagram` | Instagram | 📷 |
| `facebook` | Facebook | 👥 |
| `youtube` | YouTube | 📺 |
| `twitter` | X/Twitter | 🐦 |
| `website` | Sitio Web Personal | 🌐 |
| `tiktok` | TikTok | 🎵 |
| `linkedin` | LinkedIn | 💼 |
| `other` | Otro tipo de red | 🔗 |

## Relaciones

> [!important] Relaciones Clave
> 
- **[[Coach-DB-Fields\|Coach]]** - Coach propietario de esta red social
- **[[Coach]]** - Documentación completa del actor Coach

## Ejemplos de Uso

### Coach con múltiples redes del mismo tipo

```yaml
# Coach puede tener 2 Instagrams:
- id: "550e8400-e29b-41d4-a716-446655440010"
  coachId: "550e8400-e29b-41d4-a716-446655440001"
  socialNetworkName: "Instagram Personal"
  type: "instagram"
  socialNetworkUrl: "https://instagram.com/coach_carlos"

- id: "550e8400-e29b-41d4-a716-446655440011"
  coachId: "550e8400-e29b-41d4-a716-446655440001"
  socialNetworkName: "Instagram Negocio"
  type: "instagram"
  socialNetworkUrl: "https://instagram.com/coach_carlos_pro"
```

### Coach con diferentes tipos de redes

```yaml
- id: "550e8400-e29b-41d4-a716-446655440012"
  coachId: "550e8400-e29b-41d4-a716-446655440001"
  socialNetworkName: "Canal de YouTube"
  type: "youtube"
  socialNetworkUrl: "https://youtube.com/c/coach_carlos"

- id: "550e8400-e29b-41d4-a716-446655440013"
  coachId: "550e8400-e29b-41d4-a716-446655440001"
  socialNetworkName: "Sitio Web Personal"
  type: "website"
  socialNetworkUrl: "https://coachcarlos.com"

- id: "550e8400-e29b-41d4-a716-446655440014"
  coachId: "550e8400-e29b-41d4-a716-446655440001"
  socialNetworkName: "Facebook Oficial"
  type: "facebook"
  socialNetworkUrl: "https://facebook.com/coachcarlos"
```

## Vista de Base de Datos

![[CoachSocialNetworks.base]]

## Consultas Comunes

> [!example] Ejemplos de uso
> 
**Obtener todas las redes de un coach:**
```
SELECT * FROM CoachSocialNetwork 
WHERE coachId = '550e8400-e29b-41d4-a716-446655440001'
```

**Contar redes por tipo:**
```
SELECT type, COUNT(*) as total 
FROM CoachSocialNetwork 
GROUP BY type
```

**Coaches con Instagram verificado:**
```
SELECT c.fullName, sn.socialNetworkUrl 
FROM Coach c
JOIN CoachSocialNetwork sn ON c.id = sn.coachId
WHERE sn.type = 'instagram' AND c.verificationStatus = 'verified'
```

---

> [!faq] ¿Necesitas más información?
> Consulta la documentación del [[Coach-DB-Fields|Coach]] para ver todos los campos del coach.
> 
> Visita [[Coach]] para entender el rol y funcionalidades del coach en el sistema.

*Última actualización: 2024-03-15*
