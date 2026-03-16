---
date: 2026-03-15
tags: [coachrun, persona, certificaciones, especializaciones, credibilidad, opcional]
fecha-creacion: 2026-03-15
version: 2.0
---

# Certificaciones y Especializaciones

> **"Las credenciales deportivas son opcionales, pero aumentan tu credibilidad."**

---

## 🎯 Concepto Clave

En CoachRun, las **certificaciones** y **especializaciones** son completamente **opcionales**. 

No necesitas títulos formales para:
- ✅ Crear planes
- ✅ Cobrar por tus planes
- ✅ Tener éxito en la plataforma

Son útiles para:
- 🏆 Diferenciarte de otros creadores
- 💪 Generar confianza en potenciales suscriptores
- 📈 Justificar precios más altos
- ✓ Obtener el badge "Verificado"

---

## 📜 Certificaciones

### ¿Qué son?
Documentos que acreditan formación formal en una disciplina deportiva.

### Ejemplos
- **Certificación CrossFit Nivel 1** - CrossFit Inc.
- **Personal Trainer Certificado** - ISSA, ACE, NASM
- **Nutricionista Deportivo** - Universidad / Colegio de nutricionistas
- **Entrenador de Running** - RRCA, USATF
- **Instructor de Yoga** - Yoga Alliance RYT-200/500
- **Entrenador de Natación** - ASCA
- **Preparador Físico** - NSCA-CSCS

---

### Campos de Certificación

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **name** | VARCHAR(255) | Nombre de la certificación |
| **issuer** | VARCHAR(255) | Entidad emisora (ej: CrossFit Inc.) |
| **dateObtained** | DATE | Fecha de obtención |
| **expirationDate** | DATE | Fecha de expiración (si aplica) |
| **documentUrl** | VARCHAR(500) | URL del documento/evidencia |
| **isVerified** | BOOLEAN | Verificado por plataforma |

---

### Proceso de Verificación

1. **Subida**: La persona sube su certificado (PDF, imagen)
2. **Revisión**: Equipo de CoachRun verifica autenticidad
3. **Aprobación**: Se marca como `isVerified = true`
4. **Badge**: Aparece indicador "Certificación Verificada" en el perfil

**Tiempo estimado**: 24-48 horas

---

### Base de Datos: `person_certifications`

```sql
CREATE TABLE "person_certifications" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "person_id" uuid NOT NULL REFERENCES "persons"("id") ON DELETE CASCADE,
    "name" varchar(255) NOT NULL,
    "issuer" varchar(255) NOT NULL,
    "date_obtained" date NOT NULL,
    "expiration_date" date,
    "document_url" varchar(500),
    "is_verified" boolean DEFAULT false,
    "created_at" timestamp DEFAULT now(),
    "updated_at" timestamp DEFAULT now()
);
```

---

## 🎯 Especializaciones

### ¿Qué son?
Áreas de expertise deportivo que una persona domina, con nivel y años de experiencia.

### Ejemplos de Especializaciones
- Running (5K, 10K, maratón, trail)
- CrossFit
- Nutrición deportiva
- Musculación / Bodybuilding
- Yoga
- Pilates
- Natación
- Ciclismo
- Artes marciales
- Escalada
- etc.

---

### Niveles de Especialización

| Nivel | Descripción | Ejemplo Running |
|-------|-------------|-----------------|
| **beginner** | Conocimiento básico | Corre 5K ocasionalmente |
| **intermediate** | Experiencia moderada | Corre 10K regularmente |
| **advanced** | Alto dominio | Corre medios maratones |
| **expert** | Experto reconocido | Corre maratones, entrena otros |

---

### Campos de Especialización

| Campo | Tipo | Descripción |
|-------|------|-------------|
| **discipline** | VARCHAR(100) | Nombre de la disciplina |
| **level** | ENUM | beginner/intermediate/advanced/expert |
| **yearsExperience** | INTEGER | Años de experiencia práctica |

---

### Base de Datos: `person_specializations`

```sql
CREATE TABLE "person_specializations" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "person_id" uuid NOT NULL REFERENCES "persons"("id") ON DELETE CASCADE,
    "discipline" varchar(100) NOT NULL,
    "level" expertise_level DEFAULT 'beginner',
    "years_experience" integer DEFAULT 0,
    "created_at" timestamp DEFAULT now(),
    "updated_at" timestamp DEFAULT now()
);
```

---

## 💡 Ejemplos de Uso

### Ejemplo 1: Experto Certificado
**Laura** - Nutricionista deportiva profesional

```yaml
Certificaciones:
  - name: "Nutricionista Deportivo"
    issuer: "Colegio de Nutricionistas de Chile"
    verified: true
  - name: "Certificación en Nutrición de Alto Rendimiento"
    issuer: "ISSN"
    verified: true

Especializaciones:
  - discipline: "Nutrición Deportiva"
    level: expert
    yearsExperience: 10
  - discipline: "Pérdida de Grasa"
    level: expert
    yearsExperience: 8
```

**Resultado**: Perfil premium con badge "Experto Verificado". Puede cobrar $39.99-$49.99/mes.

---

### Ejemplo 2: Autodidacta Experimentado
**Diego** - Corredor aficionado apasionado

```yaml
Certificaciones:
  - name: "Ninguna formal"
  
Especializaciones:
  - discipline: "Running"
    level: advanced
    yearsExperience: 5
  - discipline: "Trail Running"
    level: intermediate
    yearsExperience: 3
```

**Resultado**: Aunque no tiene certificaciones, su experiencia práctica de 5 años le da credibilidad. Cobra $9.99-$19.99/mes y tiene excelentes reviews (4.6 ⭐).

---

### Ejemplo 3: Principiante Compartidor
**Ana** - Apasionada del yoga, empezó hace 1 año

```yaml
Certificaciones:
  - name: "Yoga Teacher Training 200h"
    issuer: "Yoga Alliance"
    verified: false (en proceso)

Especializaciones:
  - discipline: "Yoga"
    level: beginner
    yearsExperience: 1
```

**Resultado**: Creó un plan "Yoga para principiantes desde cero" basado en su propio aprendizaje. Precio accesible $4.99/mes. Sus suscriptores valoran que "entiende lo que se siente empezar".

---

## 🏆 Ventajas de Tener Certificaciones/Especializaciones

### Sin Certificaciones (También válido)
- ✅ Puedes crear planes
- ✅ Puedes cobrar
- ✅ Puedes tener éxito
- ⚠️ Menor credibilidad inicial
- ⚠️ Precios generalmente más bajos

### Con Certificaciones
- ✅ Mayor credibilidad
- ✅ Badge "Verificado"
- ✅ Puedes justificar precios más altos
- ✅ Destacas en búsquedas
- ✅ Mayor confianza del consumidor

---

## 🔄 Actualización de Credenciales

### Certificaciones
- Se pueden agregar nuevas en cualquier momento
- Las expiradas se marcan automáticamente
- Renovaciones requieren nueva verificación

### Especializaciones
- Nivel puede incrementar con el tiempo
- Años de experiencia se actualizan automáticamente
- Se pueden agregar nuevas disciplinas

---

## 🔗 Navegación

**Anterior:** [[Persona]] | [[Persona-DB-Fields]]  
**Siguiente:** [[Redes-Sociales]]  
**Relacionados:** 
- [[Persona]] - Definición del actor
- [[Perfil y Verificación del Coach]] - Proceso de verificación
- [[Estructura del Plan]] - Creación de planes

---

*Fecha de creación: 2026-03-15*  
*Última actualización: 2026-03-15*
*Versión: 2.0*  
*Tags: #coachrun #certificaciones #especializaciones #credibilidad #verificacion #opcional*
