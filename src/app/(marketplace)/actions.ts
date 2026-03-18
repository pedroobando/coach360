'use server';

import { db } from '@/db';
import { plans, coaches, users, planPurchases, reviews } from '@/db/schema';
import { eq, and, desc, sql, avg, count } from 'drizzle-orm';

// Tipo para el plan con información del coach
export type PlanWithCoach = {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  isFree: boolean;
  durationWeeks: number;
  discipline: string | null;
  planCategory: 'training' | 'nutrition';
  status: string;
  coach: {
    id: string;
    fullName: string;
    avatarUrl: string | null;
    averageRating: number;
  };
  averageRating: number;
  reviewCount: number;
};

// Obtener planes destacados (para home)
export async function getFeaturedPlans(limit: number = 6): Promise<PlanWithCoach[]> {
  const result = await db
    .select({
      id: plans.id,
      title: plans.title,
      description: plans.description,
      price: plans.price,
      currency: plans.currency,
      isFree: plans.isFree,
      durationWeeks: plans.durationWeeks,
      discipline: plans.discipline,
      planCategory: plans.planCategory,
      status: plans.status,
      coachId: coaches.id,
      coachName: users.name,
      coachAvatar: users.image,
      coachRating: coaches.averageRating,
    })
    .from(plans)
    .innerJoin(coaches, eq(plans.creatorId, coaches.id))
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(
      and(
        eq(plans.status, 'active'),
        eq(plans.isDeleted, false)
      )
    )
    .orderBy(desc(plans.createdAt))
    .limit(limit);

  // Obtener ratings promedio y conteos
  const plansWithRatings = await Promise.all(
    result.map(async (plan) => {
      const ratingResult = await db
        .select({
          averageRating: avg(reviews.rating),
          count: count(reviews.id),
        })
        .from(reviews)
        .where(eq(reviews.planId, plan.id));

      return {
        ...plan,
        coach: {
          id: plan.coachId,
          fullName: plan.coachName || 'Coach',
          avatarUrl: plan.coachAvatar,
          averageRating: Number(plan.coachRating) || 0,
        },
        averageRating: Number(ratingResult[0]?.averageRating) || 0,
        reviewCount: Number(ratingResult[0]?.count) || 0,
      };
    })
  );

  return plansWithRatings;
}

// Obtener todos los planes con filtros
export async function getPlans(filters?: {
  category?: string;
  discipline?: string;
  minPrice?: number;
  maxPrice?: number;
  duration?: number;
  search?: string;
}): Promise<PlanWithCoach[]> {
  let query = db
    .select({
      id: plans.id,
      title: plans.title,
      description: plans.description,
      price: plans.price,
      currency: plans.currency,
      isFree: plans.isFree,
      durationWeeks: plans.durationWeeks,
      discipline: plans.discipline,
      planCategory: plans.planCategory,
      status: plans.status,
      coachId: coaches.id,
      coachName: users.name,
      coachAvatar: users.image,
      coachRating: coaches.averageRating,
    })
    .from(plans)
    .innerJoin(coaches, eq(plans.creatorId, coaches.id))
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(
      and(
        eq(plans.status, 'active'),
        eq(plans.isDeleted, false)
      )
    );

  // Aplicar filtros
  if (filters?.category && filters.category !== 'all') {
    query = query.where(eq(plans.planCategory, filters.category as 'training' | 'nutrition'));
  }

  if (filters?.discipline && filters.discipline !== 'all') {
    query = query.where(eq(plans.discipline, filters.discipline));
  }

  if (filters?.minPrice !== undefined) {
    query = query.where(sql`${plans.price} >= ${filters.minPrice}`);
  }

  if (filters?.maxPrice !== undefined) {
    query = query.where(sql`${plans.price} <= ${filters.maxPrice}`);
  }

  if (filters?.duration) {
    query = query.where(sql`${plans.durationWeeks} <= ${filters.duration}`);
  }

  if (filters?.search) {
    query = query.where(
      sql`(
        ${plans.title} ILIKE ${`%${filters.search}%`} OR
        ${plans.description} ILIKE ${`%${filters.search}%`}
      )`
    );
  }

  const result = await query.orderBy(desc(plans.createdAt));

  // Obtener ratings
  const plansWithRatings = await Promise.all(
    result.map(async (plan) => {
      const ratingResult = await db
        .select({
          averageRating: avg(reviews.rating),
          count: count(reviews.id),
        })
        .from(reviews)
        .where(eq(reviews.planId, plan.id));

      return {
        ...plan,
        coach: {
          id: plan.coachId,
          fullName: plan.coachName || 'Coach',
          avatarUrl: plan.coachAvatar,
          averageRating: Number(plan.coachRating) || 0,
        },
        averageRating: Number(ratingResult[0]?.averageRating) || 0,
        reviewCount: Number(ratingResult[0]?.count) || 0,
      };
    })
  );

  return plansWithRatings;
}

// Obtener un plan específico por ID
export async function getPlanById(id: string): Promise<PlanWithCoach | null> {
  const result = await db
    .select({
      id: plans.id,
      title: plans.title,
      description: plans.description,
      price: plans.price,
      currency: plans.currency,
      isFree: plans.isFree,
      durationWeeks: plans.durationWeeks,
      discipline: plans.discipline,
      planCategory: plans.planCategory,
      status: plans.status,
      coachId: coaches.id,
      coachName: users.name,
      coachAvatar: users.image,
      coachBio: coaches.bio,
      coachRating: coaches.averageRating,
      coachTotalPlans: coaches.totalPlansCreated,
    })
    .from(plans)
    .innerJoin(coaches, eq(plans.creatorId, coaches.id))
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(
      and(
        eq(plans.id, id),
        eq(plans.isDeleted, false)
      )
    )
    .limit(1);

  if (result.length === 0) {
    return null;
  }

  const plan = result[0];

  // Obtener rating del plan
  const ratingResult = await db
    .select({
      averageRating: avg(reviews.rating),
      count: count(reviews.id),
    })
    .from(reviews)
    .where(eq(reviews.planId, plan.id));

  return {
    ...plan,
    coach: {
      id: plan.coachId,
      fullName: plan.coachName || 'Coach',
      avatarUrl: plan.coachAvatar,
      averageRating: Number(plan.coachRating) || 0,
    },
    averageRating: Number(ratingResult[0]?.averageRating) || 0,
    reviewCount: Number(ratingResult[0]?.count) || 0,
  };
}

// Obtener disciplinas únicas
export async function getDisciplines(): Promise<string[]> {
  const result = await db
    .select({ discipline: plans.discipline })
    .from(plans)
    .where(
      and(
        eq(plans.status, 'active'),
        eq(plans.isDeleted, false),
        sql`${plans.discipline} IS NOT NULL`
      )
    )
    .groupBy(plans.discipline)
    .orderBy(plans.discipline);

  return result.map(r => r.discipline).filter(Boolean) as string[];
}

// Obtener coaches destacados
export async function getFeaturedCoaches(limit: number = 6) {
  const result = await db
    .select({
      id: coaches.id,
      fullName: users.name,
      avatarUrl: users.image,
      bio: coaches.bio,
      city: coaches.city,
      country: coaches.country,
      averageRating: coaches.averageRating,
      totalPlans: coaches.totalPlansCreated,
    })
    .from(coaches)
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(eq(coaches.verified, true))
    .orderBy(desc(coaches.averageRating))
    .limit(limit);

  return result.map(coach => ({
    ...coach,
    averageRating: Number(coach.averageRating) || 0,
  }));
}

// Obtener todos los coaches
export async function getCoaches() {
  const result = await db
    .select({
      id: coaches.id,
      fullName: users.name,
      avatarUrl: users.image,
      bio: coaches.bio,
      city: coaches.city,
      country: coaches.country,
      averageRating: coaches.averageRating,
      totalPlans: coaches.totalPlansCreated,
      totalSold: coaches.totalPlansSold,
    })
    .from(coaches)
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(eq(coaches.verified, true))
    .orderBy(desc(coaches.averageRating));

  return result.map(coach => ({
    ...coach,
    averageRating: Number(coach.averageRating) || 0,
  }));
}

// Obtener coach por ID con sus planes
export async function getCoachById(id: string) {
  const coachResult = await db
    .select({
      id: coaches.id,
      fullName: users.name,
      avatarUrl: users.image,
      bio: coaches.bio,
      city: coaches.city,
      country: coaches.country,
      averageRating: coaches.averageRating,
      totalPlans: coaches.totalPlansCreated,
      totalSold: coaches.totalPlansSold,
    })
    .from(coaches)
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(eq(coaches.id, id))
    .limit(1);

  if (coachResult.length === 0) {
    return null;
  }

  const coach = coachResult[0];

  // Obtener planes del coach
  const coachPlans = await db
    .select({
      id: plans.id,
      title: plans.title,
      description: plans.description,
      price: plans.price,
      currency: plans.currency,
      isFree: plans.isFree,
      durationWeeks: plans.durationWeeks,
      discipline: plans.discipline,
      planCategory: plans.planCategory,
    })
    .from(plans)
    .where(
      and(
        eq(plans.creatorId, id),
        eq(plans.status, 'active'),
        eq(plans.isDeleted, false)
      )
    )
    .orderBy(desc(plans.createdAt));

  // Obtener ratings de cada plan
  const plansWithRatings = await Promise.all(
    coachPlans.map(async (plan) => {
      const ratingResult = await db
        .select({
          averageRating: avg(reviews.rating),
          count: count(reviews.id),
        })
        .from(reviews)
        .where(eq(reviews.planId, plan.id));

      return {
        ...plan,
        averageRating: Number(ratingResult[0]?.averageRating) || 0,
        reviewCount: Number(ratingResult[0]?.count) || 0,
      };
    })
  );

  return {
    ...coach,
    averageRating: Number(coach.averageRating) || 0,
    plans: plansWithRatings,
  };
}

// Búsqueda global
export async function searchMarketplace(query: string) {
  const searchTerm = `%${query}%`;

  // Buscar planes
  const plansResult = await db
    .select({
      id: plans.id,
      title: plans.title,
      description: plans.description,
      price: plans.price,
      isFree: plans.isFree,
      coachName: users.name,
      type: sql<string>`'plan'`.as('type'),
    })
    .from(plans)
    .innerJoin(coaches, eq(plans.creatorId, coaches.id))
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(
      and(
        eq(plans.status, 'active'),
        eq(plans.isDeleted, false),
        sql`(
          ${plans.title} ILIKE ${searchTerm} OR
          ${plans.description} ILIKE ${searchTerm}
        )`
      )
    )
    .limit(10);

  // Buscar coaches
  const coachesResult = await db
    .select({
      id: coaches.id,
      title: users.name,
      description: coaches.bio,
      price: sql<number>`0`.as('price'),
      isFree: sql<boolean>`false`.as('is_free'),
      coachName: sql<string>`''`.as('coach_name'),
      type: sql<string>`'coach'`.as('type'),
    })
    .from(coaches)
    .innerJoin(users, eq(coaches.userId, users.id))
    .where(
      and(
        eq(coaches.verified, true),
        sql`(
          ${users.name} ILIKE ${searchTerm} OR
          ${coaches.bio} ILIKE ${searchTerm}
        )`
      )
    )
    .limit(10);

  return {
    plans: plansResult,
    coaches: coachesResult,
    total: plansResult.length + coachesResult.length,
  };
}
