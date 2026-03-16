// Better Auth schemas
import * as authSchema from './auth.schema';

// Person schemas
import * as personSchema from './person.schema';
import * as personCertificationSchema from './person-certification.schema';
import * as personSpecializationSchema from './person-specialization.schema';
import * as personSocialSchema from './person-social.schema';

// Plan schemas
import * as planSchema from './plan.schema';
import * as planSubscriptionSchema from './plan-subscription.schema';
import * as weekSchema from './week.schema';
import * as daySchema from './day.schema';
import * as blockSchema from './block.schema';

// Training schemas
import * as trainingPlanSchema from './training-plan.schema';
import * as trainingActivitySchema from './training-activity.schema';
import * as trainingBlockActivitySchema from './training-block-activity.schema';

// Nutrition schemas
import * as nutritionPlanSchema from './nutrition-plan.schema';
import * as nutritionActivitySchema from './nutrition-activity.schema';
import * as nutritionBlockActivitySchema from './nutrition-block-activity.schema';

// Combine all schemas for migrations
export const dbSchema = {
  // Better Auth
  ...authSchema,
  
  // Person schemas
  ...personSchema,
  ...personCertificationSchema,
  ...personSpecializationSchema,
  ...personSocialSchema,
  
  // Plan schemas
  ...planSchema,
  ...planSubscriptionSchema,
  ...weekSchema,
  ...daySchema,
  ...blockSchema,
  
  // Training schemas
  ...trainingPlanSchema,
  ...trainingActivitySchema,
  ...trainingBlockActivitySchema,
  
  // Nutrition schemas
  ...nutritionPlanSchema,
  ...nutritionActivitySchema,
  ...nutritionBlockActivitySchema,
} as const;

// Re-export Person types
export type { Person, NewPerson } from './person.schema';
export type { PersonCertification, NewPersonCertification } from './person-certification.schema';
export type { PersonSpecialization, NewPersonSpecialization } from './person-specialization.schema';
export type { PersonSocialNetwork, NewPersonSocialNetwork } from './person-social.schema';

// Re-export Plan types
export type { Plan, NewPlan } from './plan.schema';
export type { PlanSubscription, NewPlanSubscription } from './plan-subscription.schema';
export type { Week, NewWeek } from './week.schema';
export type { Day, NewDay } from './day.schema';
export type { Block, NewBlock } from './block.schema';

// Re-export Training types
export type { TrainingPlan, NewTrainingPlan } from './training-plan.schema';
export type { TrainingActivity, NewTrainingActivity } from './training-activity.schema';
export type { TrainingBlockActivity, NewTrainingBlockActivity } from './training-block-activity.schema';

// Re-export Nutrition types
export type { NutritionPlan, NewNutritionPlan } from './nutrition-plan.schema';
export type { NutritionActivity, NewNutritionActivity } from './nutrition-activity.schema';
export type { NutritionBlockActivity, NewNutritionBlockActivity } from './nutrition-block-activity.schema';
