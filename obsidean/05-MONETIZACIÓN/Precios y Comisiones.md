---
date: 2026-03-15
tags: [coach360, monetizacion, precios, comisiones, pagos, ingresos]
fecha-creacion: 2026-03-15
---

# Precios y Comisiones

> **"Transparencia en los números. Justicia en la distribución."**

---

## 💰 Estructura de Precios

### Rango de Precios

Los coaches pueden fijar el precio de sus planes dentro de este rango:

| Precio | Tipo | Público Objetivo |
|--------|------|------------------|
| **$4.99** | Mínimo | Accesible, volumen alto |
| **$9.99** | Introductorio | Principiantes |
| **$14.99** | Estándar | Mayoría de planes |
| **$19.99** | Premium | Intermedios-avanzados |
| **$29.99** | Elite | Especialización |
| **$49.99** | Máximo | Seguimiento intensivo |

### Suscripción Mensual

- **Modelo:** Suscripción recurrente mensual
- **Independiente:** De la duración del plan (2 semanas, 3 meses, etc.)
- **Cobro:** Atleta paga al inicio de cada mes
- **Acceso:** Mientras pague, accede al plan activo

---

## 📊 Desglose de Comisiones

### Comisión de la App: 20%

La app Coach360 retiene el 20% de cada suscripción como comisión.

### Distribución del Pago

```
Ejemplo: Plan a $9.99/mes

ATLETA PAGA: $9.99
        ↓
┌─────────────────────────────────────┐
│  APP COACH360 (20%)                 │
│  Retención: $2.00                   │
│  • Mantenimiento plataforma         │
│  • Procesamiento pagos              │
│  • Soporte técnico                  │
│  • Marketing                        │
└─────────────────────────────────────┘
        ↓
┌─────────────────────────────────────┐
│  COACH (80%)                        │
│  Recibe: $7.99                      │
│  • Transferencia bancaria mensual   │
└─────────────────────────────────────┘
```

### Ejemplos por Precio

| Precio Plan | App (20%) | Coach (80%) |
|-------------|-----------|-------------|
| $4.99 | $1.00 | $3.99 |
| $9.99 | $2.00 | $7.99 |
| $14.99 | $3.00 | $11.99 |
| $19.99 | $4.00 | $15.99 |
| $29.99 | $6.00 | $23.99 |
| $49.99 | $10.00 | $39.99 |

---

## 💳 Flujo de Pagos

### Opción A: Recomendada

```
FLUJO SEGURO (Implementado):

1. Atleta suscribe a plan
        ↓
2. Atleta paga a Coach360 (Stripe/PayPal)
        ↓
3. Coach360 retiene 20%
        ↓
4. Coach360 acumula saldo del coach
        ↓
5. Día 1 de mes siguiente:
   • Si saldo ≥ $50 → Transferencia bancaria
   • Si saldo < $50 → Acumula para siguiente mes
        ↓
6. Coach recibe en cuenta bancaria
```

**Ventajas:**
- ✅ Seguro para atletas (garantía de servicio)
- ✅ Coach recibe pagos garantizados
- ✅ Facilita reembolsos y disputas
- ✅ Transparencia total

### Opción B: No Implementada

```
FLUJO DIRECTO (No recomendado):

Atleta paga directo al Coach → Coach paga 20% a Coach360
```

**Problemas:**
- ❌ Riesgo de fraude para atleta
- ❌ Difícil cobrar comisión
- ❌ Sin protección al consumidor

**Decisión:** Usar únicamente **Opción A**

---

## 🏦 Pagos al Coach

### Frecuencia

- **Mensual:** Transferencias el día 1 de cada mes
- **Acumulación:** Si no alcanza mínimo, acumula

### Mínimo de Pago

- **Umbral:** $50 USD
- Si no alcanza: Se acumula al mes siguiente
- Ejemplo: $30 en enero + $40 en febrero = $70 en marzo

### Métodos de Pago

- Transferencia bancaria (principal)
- PayPal (opcional)
- Wise (TransferWise) para internacional

### Configuración

En [[Perfil y Verificación del Coach|onboarding del coach]]:
- Número de cuenta bancaria
- Nombre del banco
- Swift/BIC (para internacional)
- PayPal email (opcional)

---

## 💵 Monedas Soportadas

### Moneda Base

- **USD** (Dólares estadounidenses)
- Todos los precios se fijan en USD

### Monedas Locales (Display)

La app muestra precios convertidos según ubicación:

| País | Moneda Display | Ejemplo $9.99 USD |
|------|----------------|-------------------|
| México | MXN | ~$170 MXN |
| Colombia | COP | ~$40,000 COP |
| Argentina | ARS | ~$8,500 ARS |
| España | EUR | ~€9.20 EUR |
| Chile | CLP | ~$9,200 CLP |

**Nota:** El cobro se hace en USD, el display es informativo.

---

## 📈 Escenarios de Ingresos

### Coach Principiante

**Escenario:**
- Precio: $9.99
- Atletas: 15
- Planes: 3 grupales

**Cálculo:**
```
15 atletas × $9.99 × 80% = $119.88/mes
Ingreso anual: $1,438.56
```

### Coach Establecido

**Escenario:**
- Precio: $19.99 (mix $9.99-$29.99)
- Atletas: 50
- Planes: 5 grupales + 10 individuales

**Cálculo:**
```
50 atletas × $19.99 avg × 80% = $799.60/mes
Ingreso anual: $9,595.20
```

### Coach Elite

**Escenario:**
- Precio: $39.99 (planes premium)
- Atletas: 100
- Planes: 2 grupales grandes + 30 individuales

**Cálculo:**
```
100 atletas × $39.99 × 80% = $3,199.20/mes
Ingreso anual: $38,390.40
```

---

## 💡 Estrategias de Precios

### Para Nuevos Coaches

1. **Precio introductorio:** $4.99-$9.99
2. **Objetivo:** Volumen y reviews
3. **Estrategia:** Subir precio gradualmente

### Para Coaches Establecidos

1. **Diferenciación:** $14.99-$19.99
2. **Justificación:** Experiencia y resultados
3. **Paquetes:** Descuento por 3 meses

### Para Coaches Elite

1. **Premium:** $29.99-$49.99
2. **Valor agregado:** Seguimiento diario, ajustes personalizados
3. **Exclusividad:** Cupos limitados

---

## 🎯 Promociones y Descuentos

### Descuento por Compromiso

- 3 meses por precio de 2.5 (17% descuento)
- 6 meses por precio de 5 (17% descuento)
- 12 meses por precio de 10 (17% descuento)

### Planes Gratuitos

Ver: [[Planes Gratuitos vs Pagos]]

- Máximo 2 semanas
- Máximo 30 atletas
- Máximo 5 planes por coach
- Sin ingresos para el coach

---

## 📋 Reportes de Ingresos

### Para Coaches

**Dashboard financiero:**
```
RESUMEN MARZO 2024

Ingresos brutos: $999.00
Comisión app (20%): -$199.80
Ingresos netos: $799.20

Desglose por plan:
• Plan Maratón: $599.40 (60 atletas)
• Plan 10k: $199.80 (20 atletas)

Próximo pago: 01 Abril 2024
Monto: $799.20
```

### Para la App

**Métricas globales:**
- Total ingresos brutos
- Total comisiones retenidas
- Payouts a coaches
- Crecimiento mensual

---

## 🔗 Navegación

**Anterior:** [[Sistema de Calificaciones]]  
**Siguiente:** [[Planes Gratuitos vs Pagos]]  
**Relacionados:** [[02 - Modelo de Negocio]] | [[Persona]] | [[Perfil y Verificación del Coach]]

---

*Fecha de creación: 2024-03-12*  
*Última actualización: 2026-03-15*
*Tags: #coach360 #monetizacion #precios #comisiones #pagos #ingresos*