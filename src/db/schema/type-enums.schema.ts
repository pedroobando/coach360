import { pgEnum } from 'drizzle-orm/pg-core';

// Categoría del plan: Entrenamiento o Nutrición
export const planCategoryEnum = pgEnum('plan_category', ['training', 'nutrition']);

// Estado del plan
export const planStatusEnum = pgEnum('plan_status', ['draft', 'active', 'archived']);

// Tipo de bloque en entrenamiento o nutrición
export const blockTypeEnum = pgEnum('block_type', [
  'warmup', // Calentamiento (entrenamiento)
  'main', // Trabajo principal (entrenamiento)
  'cooldown', // Vuelta a la calma (entrenamiento)
  'breakfast', // Desayuno (nutrición)
  'lunch', // Almuerzo (nutrición)
  'dinner', // Cena (nutrición)
  'snack', // Colación (nutrición)
]);

// Unidades de medida para entrenamiento
export const trainingUnitEnum = pgEnum('training_unit', [
  'meters', // Metros
  'minutes', // Minutos
  'km', // Kilómetros
  'repetitions', // Repeticiones
  'series', // Series
]);

// Unidades de medida para nutrición
export const nutritionUnitEnum = pgEnum('nutrition_unit', [
  'grams', // Gramos
  'ml', // Mililitros
  'units', // Unidades
  'cups', // Tazas
  'spoons', // Cucharadas
]);

// Tipos de redes sociales
export const socialNetworkTypeEnum = pgEnum('social_network_type', [
  'instagram',
  'facebook',
  'youtube',
  'twitter',
  'website',
  'tiktok',
  'linkedin',
  'other',
]);

// Estado de verificación del coach
export const verificationStatusEnum = pgEnum('verification_status', [
  'verified', // Verificado
  'pending', // Pendiente
  'unverified', // No verificado
]);

// Estado de suscripción a plan (DEPRECATED - mantener por compatibilidad)
export const subscriptionStatusEnum = pgEnum('subscription_status', [
  'active', // Activa
  'cancelled', // Cancelada
  'expired', // Expirada
]);

// Nivel de especialización/certificación
export const expertiseLevelEnum = pgEnum('expertise_level', [
  'beginner', // Principiante
  'intermediate', // Intermedio
  'advanced', // Avanzado
  'expert', // Experto
]);

// ==========================================
// NUEVOS ENUMS PARA MARKETPLACE
// ==========================================

// Estado de compra de plan
export const purchaseStatusEnum = pgEnum('purchase_status', [
  'pending', // Pendiente de verificación de pago
  'verified', // Pago verificado, compra completada
  'rejected', // Pago rechazado
]);

// Estado de ejecución del plan
export const executionStatusEnum = pgEnum('execution_status', [
  'not_started', // No iniciada
  'in_progress', // En progreso
  'completed', // Completada
  'abandoned', // Abandonada
]);

// Estado de comprobante de pago
export const receiptStatusEnum = pgEnum('receipt_status', [
  'pending', // Pendiente de revisión
  'verified', // Verificado
  'rejected', // Rechazado
]);

// Tipos de cuenta bancaria
export const accountTypeEnum = pgEnum('account_type', [
  'ahorros', // Cuenta de ahorros
  'corriente', // Cuenta corriente
]);
