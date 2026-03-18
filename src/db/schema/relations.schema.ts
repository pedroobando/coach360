import { relations } from 'drizzle-orm';

// Auth schemas (Better Auth)
import { users, sessions, accounts } from './auth.schema';

// Person schemas
import { persons } from './person.schema';
import { personCertifications } from './person-certification.schema';
import { personSpecializations } from './person-specialization.schema';
import { personSocialNetworks } from './person-social.schema';

// Plan schemas
import { plans } from './plan.schema';
import { planSubscriptions } from './plan-subscription.schema';
import { weeks } from './week.schema';
import { days } from './day.schema';
import { blocks } from './block.schema';

// Training schemas
import { trainingPlans } from './training-plan.schema';
import { trainingActivities } from './training-activity.schema';
import { trainingBlockActivities } from './training-block-activity.schema';

// Nutrition schemas
import { nutritionPlans } from './nutrition-plan.schema';
import { nutritionActivities } from './nutrition-activity.schema';
import { nutritionBlockActivities } from './nutrition-block-activity.schema';

// ==========================================
// NEW: Marketplace schemas
// ==========================================
import { countries } from './countries.schema';
import { banks } from './banks.schema';
import { bankAccounts } from './bank-accounts.schema';
import { planPurchases } from './plan-purchases.schema';
import { planExecutions } from './plan-executions.schema';
import { paymentReceipts } from './payment-receipts.schema';
import { reviews } from './reviews.schema';

// ==========================================
// AUTH RELATIONS (Better Auth)
// ==========================================

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  person: many(persons),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

// ==========================================
// PERSON RELATIONS
// ==========================================

export const personsRelations = relations(persons, ({ one, many }) => ({
  user: one(users, {
    fields: [persons.userId],
    references: [users.id],
  }),
  certifications: many(personCertifications),
  specializations: many(personSpecializations),
  socialNetworks: many(personSocialNetworks),
  createdPlans: many(plans),
  trainingActivities: many(trainingActivities),
  nutritionActivities: many(nutritionActivities),
  subscriptions: many(planSubscriptions),
  // NEW: Marketplace relations
  purchases: many(planPurchases),
  paymentReceipts: many(paymentReceipts),
  reviews: many(reviews),
}));

export const personCertificationsRelations = relations(personCertifications, ({ one }) => ({
  person: one(persons, {
    fields: [personCertifications.personId],
    references: [persons.id],
  }),
}));

export const personSpecializationsRelations = relations(personSpecializations, ({ one }) => ({
  person: one(persons, {
    fields: [personSpecializations.personId],
    references: [persons.id],
  }),
}));

export const personSocialNetworksRelations = relations(personSocialNetworks, ({ one }) => ({
  person: one(persons, {
    fields: [personSocialNetworks.personId],
    references: [persons.id],
  }),
}));

// ==========================================
// PLAN HIERARCHY RELATIONS
// ==========================================

export const plansRelations = relations(plans, ({ one, many }) => ({
  creator: one(persons, {
    fields: [plans.creatorId],
    references: [persons.id],
  }),
  weeks: many(weeks),
  subscriptions: many(planSubscriptions),
  trainingPlan: one(trainingPlans),
  nutritionPlan: one(nutritionPlans),
  // NEW: Marketplace relations
  purchases: many(planPurchases),
  paymentReceipts: many(paymentReceipts),
  reviews: many(reviews),
}));

export const planSubscriptionsRelations = relations(planSubscriptions, ({ one }) => ({
  subscriber: one(persons, {
    fields: [planSubscriptions.subscriberId],
    references: [persons.id],
  }),
  plan: one(plans, {
    fields: [planSubscriptions.planId],
    references: [plans.id],
  }),
}));

export const weeksRelations = relations(weeks, ({ one, many }) => ({
  plan: one(plans, {
    fields: [weeks.planId],
    references: [plans.id],
  }),
  days: many(days),
}));

export const daysRelations = relations(days, ({ one, many }) => ({
  week: one(weeks, {
    fields: [days.weekId],
    references: [weeks.id],
  }),
  blocks: many(blocks),
}));

export const blocksRelations = relations(blocks, ({ one, many }) => ({
  day: one(days, {
    fields: [blocks.dayId],
    references: [days.id],
  }),
  trainingActivities: many(trainingBlockActivities),
  nutritionActivities: many(nutritionBlockActivities),
}));

// ==========================================
// TRAINING PLAN RELATIONS
// ==========================================

export const trainingPlansRelations = relations(trainingPlans, ({ one }) => ({
  plan: one(plans, {
    fields: [trainingPlans.planId],
    references: [plans.id],
  }),
}));

export const trainingActivitiesRelations = relations(trainingActivities, ({ one, many }) => ({
  person: one(persons, {
    fields: [trainingActivities.personId],
    references: [persons.id],
  }),
  blockActivities: many(trainingBlockActivities),
}));

export const trainingBlockActivitiesRelations = relations(trainingBlockActivities, ({ one }) => ({
  block: one(blocks, {
    fields: [trainingBlockActivities.blockId],
    references: [blocks.id],
  }),
  activity: one(trainingActivities, {
    fields: [trainingBlockActivities.trainingActivityId],
    references: [trainingActivities.id],
  }),
}));

// ==========================================
// NUTRITION PLAN RELATIONS
// ==========================================

export const nutritionPlansRelations = relations(nutritionPlans, ({ one }) => ({
  plan: one(plans, {
    fields: [nutritionPlans.planId],
    references: [plans.id],
  }),
}));

export const nutritionActivitiesRelations = relations(nutritionActivities, ({ one, many }) => ({
  person: one(persons, {
    fields: [nutritionActivities.personId],
    references: [persons.id],
  }),
  blockActivities: many(nutritionBlockActivities),
}));

export const nutritionBlockActivitiesRelations = relations(nutritionBlockActivities, ({ one }) => ({
  block: one(blocks, {
    fields: [nutritionBlockActivities.blockId],
    references: [blocks.id],
  }),
  activity: one(nutritionActivities, {
    fields: [nutritionBlockActivities.nutritionActivityId],
    references: [nutritionActivities.id],
  }),
}));

// ==========================================
// NEW: MARKETPLACE RELATIONS
// ==========================================

// Countries → Banks
export const countriesRelations = relations(countries, ({ many }) => ({
  banks: many(banks),
}));

// Banks → Country, BankAccounts
export const banksRelations = relations(banks, ({ one, many }) => ({
  country: one(countries, {
    fields: [banks.countryId],
    references: [countries.id],
  }),
  accounts: many(bankAccounts),
}));

// BankAccounts → Bank
export const bankAccountsRelations = relations(bankAccounts, ({ one }) => ({
  bank: one(banks, {
    fields: [bankAccounts.bankId],
    references: [banks.id],
  }),
}));

// PlanPurchases → Person, Plan, PaymentReceipt, Reviews, Executions
export const planPurchasesRelations = relations(planPurchases, ({ one, many }) => ({
  purchaser: one(persons, {
    fields: [planPurchases.purchaserId],
    references: [persons.id],
  }),
  plan: one(plans, {
    fields: [planPurchases.planId],
    references: [plans.id],
  }),
  paymentReceipt: one(paymentReceipts, {
    fields: [planPurchases.paymentReceiptId],
    references: [paymentReceipts.id],
  }),
  executions: many(planExecutions),
  review: one(reviews),
}));

// PlanExecutions → PlanPurchase
export const planExecutionsRelations = relations(planExecutions, ({ one }) => ({
  purchase: one(planPurchases, {
    fields: [planExecutions.purchaseId],
    references: [planPurchases.id],
  }),
}));

// PaymentReceipts → User, Plan
export const paymentReceiptsRelations = relations(paymentReceipts, ({ one }) => ({
  user: one(persons, {
    fields: [paymentReceipts.userId],
    references: [persons.id],
  }),
  plan: one(plans, {
    fields: [paymentReceipts.planId],
    references: [plans.id],
  }),
}));

// Reviews → Plan, Reviewer, Purchase
export const reviewsRelations = relations(reviews, ({ one }) => ({
  plan: one(plans, {
    fields: [reviews.planId],
    references: [plans.id],
  }),
  reviewer: one(persons, {
    fields: [reviews.reviewerId],
    references: [persons.id],
  }),
  purchase: one(planPurchases, {
    fields: [reviews.purchaseId],
    references: [planPurchases.id],
  }),
}));
