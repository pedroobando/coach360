import { pgEnum } from 'drizzle-orm/pg-core';

// Tipo de plan: Grupal o Individual
export const planTypeEnum = pgEnum('plan_type', ['group', 'individual']);

// Categoría del plan: Entrenamiento o Nutrición
export const planCategoryEnum = pgEnum('plan_category', ['training', 'nutrition']);

// Estado del plan
export const planStatusEnum = pgEnum('plan_status', ['draft', 'active', 'archived']);

// Tipo de bloque en entrenamiento o nutrición
export const blockTypeEnum = pgEnum('block_type', [
  'warmup',      // Calentamiento (entrenamiento)
  'main',        // Trabajo principal (entrenamiento)
  'cooldown',    // Vuelta a la calma (entrenamiento)
  'breakfast',   // Desayuno (nutrición)
  'lunch',       // Almuerzo (nutrición)
  'dinner',      // Cena (nutrición)
  'snack',       // Colación (nutrición)
]);

// Unidades de medida para entrenamiento
export const trainingUnitEnum = pgEnum('training_unit', [
  'meters',       // Metros
  'minutes',      // Minutos
  'km',           // Kilómetros
  'repetitions',  // Repeticiones
  'series',       // Series
]);

// Unidades de medida para nutrición
export const nutritionUnitEnum = pgEnum('nutrition_unit', [
  'grams',    // Gramos
  'ml',       // Mililitros
  'units',    // Unidades
  'cups',     // Tazas
  'spoons',   // Cucharadas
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
  'verified',    // Verificado
  'pending',     // Pendiente
  'unverified',  // No verificado
]);

// Estado de suscripción a plan
export const subscriptionStatusEnum = pgEnum('subscription_status', [
  'active',      // Activa
  'cancelled',   // Cancelada
  'expired',     // Expirada
]);

// Nivel de especialización/certificación
export const expertiseLevelEnum = pgEnum('expertise_level', [
  'beginner',       // Principiante
  'intermediate',   // Intermedio
  'advanced',       // Avanzado
  'expert',         // Experto
]);
