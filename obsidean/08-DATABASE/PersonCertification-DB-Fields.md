---
title: PersonCertification - Campos de Base de Datos
description: Entidad de certificaciones deportivas de una Persona
tags: [coach360, database, schema, persona, certification]
date: 2026-03-18
---

# Campos de Base de Datos - PersonCertification

## Tabla: `person_certifications`

Almacena las certificaciones deportivas de una Persona (cursos, títulos, licencias, etc.). Son opcionales pero dan credibilidad.

---

## Campos Principales

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **id** | UUID | NO | auto | PK - Identificador único |
| **personId** | UUID | NO | - | FK a `persons.id` - Persona dueña |
| **name** | VARCHAR(255) | NO | - | Nombre de la certificación |
| **issuer** | VARCHAR(255) | NO | - | Entidad que emitió la certificación |
| **dateObtained** | DATE | NO | - | Fecha de obtención |
| **expirationDate** | DATE | SÍ | NULL | Fecha de expiración (null si no expira) |
| **documentUrl** | VARCHAR(500) | SÍ | NULL | URL del documento probatorio (MinIO) |
| **isVerified** | BOOLEAN | NO | false | Si la certificación ha sido verificada por admin |

---

## Campos de Auditoría

| Campo | Tipo | Nullable | Default | Descripción |
|-------|------|----------|---------|-------------|
| **createdAt** | TIMESTAMP | NO | now() | Fecha de creación |
| **updatedAt** | TIMESTAMP | NO | now() | Última actualización |

---

## Índices

| Nombre | Tipo | Campos | Descripción |
|--------|------|--------|-------------|
| **person_certifications_pkey** | PRIMARY KEY | id | Identificador único |
| **person_certifications_person_id_idx** | INDEX | personId | Búsquedas por persona |
| **person_certifications_is_verified_idx** | INDEX | isVerified | Filtro por verificación |

---

## Relaciones

### Relaciones N:1
- `personCertifications` → `persons` (cada certificación pertenece a una persona)

---

## Diagrama de Relaciones

```
┌─────────────────────────────────────────────────────────────────┐
│                           PERSONS                                │
│   id (PK), userId, fullName, ...                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PERSON_CERTIFICATIONS                         │
│   id (PK), personId (FK), name, issuer, dateObtained           │
│   expirationDate, documentUrl, isVerified                       │
│   createdAt, updatedAt                                          │
└─────────────────────────────────────────────────────────────────┘
```

---

## Ejemplos de Uso

### Agregar Certificación a Persona
```typescript
await db.insert(personCertifications).values({
  personId: person.id,
  name: 'Certified Personal Trainer',
  issuer: 'American Council on Exercise',
  dateObtained: '2020-06-15',
  expirationDate: '2025-06-15',
  documentUrl: 'https://minio.example.com/certs/cpt-123.pdf'
});
```

### Obtener Certificaciones Verificadas de Persona
```typescript
const verifiedCerts = await db.query.personCertifications.findMany({
  where: and(
    eq(personCertifications.personId, personId),
    eq(personCertifications.isVerified, true)
  ),
  orderBy: desc(personCertifications.dateObtained)
});
```

### Verificar Certificación (Admin)
```typescript
await db.update(personCertifications)
  .set({ isVerified: true })
  .where(eq(personCertifications.id, certId));
```

### Listar Certificaciones Próximas a Expirar
```typescript
const expiringCerts = await db.query.personCertifications.findMany({
  where: and(
    lt(personCertifications.expirationDate, addMonths(new Date(), 1)),
    gt(personCertifications.expirationDate, new Date())
  )
});
```

---

## SQL de Creación (Referencia)

```sql
CREATE TABLE "person_certifications" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "person_id" uuid NOT NULL,
    "name" varchar(255) NOT NULL,
    "issuer" varchar(255) NOT NULL,
    "date_obtained" date NOT NULL,
    "expiration_date" date,
    "document_url" varchar(500),
    "is_verified" boolean DEFAULT false NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL,
    
    CONSTRAINT "person_certifications_person_id_fkey" 
        FOREIGN KEY ("person_id") REFERENCES "persons"("id") 
        ON DELETE CASCADE
);

-- Índices
CREATE INDEX "person_certifications_person_id_idx" ON "person_certifications"("person_id");
CREATE INDEX "person_certifications_is_verified_idx" ON "person_certifications"("is_verified");
```

---

## Ejemplos de Certificaciones Comunes

| Nombre | Issuer | Tipo |
|--------|--------|------|
| CPT - Certified Personal Trainer | ACE, NASM, ISSA | Fitness |
| NSCA-CSCS | NSCA | Strength & Conditioning |
| RD - Registered Dietitian | CDR | Nutrición |
| CrossFit Level 2 | CrossFit Inc. | CrossFit |
| USA Triathlon Coach | USAT | Triatlón |
| Les Mills Instructor | Les Mills | Grupos |

---

## 🔗 Navegación

**Anterior:** [[Person-DB-Fields]] - Persona  
**Siguiente:** [[PersonSpecialization-DB-Fields]] - Especializaciones  
**Relacionados:** 
- [[Person-DB-Fields]] - Persona padre
- [[PersonSpecialization-DB-Fields]] - Especializaciones
- [[PersonSocialNetwork-DB-Fields]] - Redes sociales

---

*Última actualización: 2026-03-18*
*Versión: 1.0*
