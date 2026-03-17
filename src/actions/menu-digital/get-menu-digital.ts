'use server';

import { count, db, eq } from '@/db';

import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';
import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';
import { recipes as recipeSchema } from '@/db/schema/recipes.schema';
import { IMenuDigital, IMenuDigital_DTOGet, IMenuDigital_Recipe } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

const columnCondition = {
  id: menuDigitalSchema.id,
  name: menuDigitalSchema.name,
  description: menuDigitalSchema.description,
  price: menuDigitalSchema.price,
  badges: menuDigitalSchema.badges,
  isSuggestion: menuDigitalSchema.isSuggestion,
  isAvailable: menuDigitalSchema.isAvailable,
  isCustomMenu: menuDigitalSchema.isCustomMenu,
  categoryId: menuDigitalSchema.categoryId,
  categoryName: menuCatSchema.name,
  createdAt: menuDigitalSchema.createdAt,
};

const columnConditionRecipe = {
  id: menuDigitalSchema.id,
  recipeId: recipeSchema.id,
  menuDigitalName: menuDigitalSchema.name,
  isAvailable: menuDigitalSchema.isAvailable,
  categoryId: menuDigitalSchema.categoryId,
  categoryName: menuCatSchema.name,
  preparationMode: recipeSchema.preparationMode,
  createdAt: menuDigitalSchema.createdAt,
};

export const getMenuDigitalAll = async (onlyActive: boolean = true): Promise<IMenuDigital[]> => {
  const condition = onlyActive
    ? db
        .select()
        .from(menuDigitalSchema)
        .where(eq(menuDigitalSchema.isAvailable, onlyActive))
        .orderBy(menuDigitalSchema.name)
    : db.select().from(menuDigitalSchema).orderBy(menuDigitalSchema.name);

  const [dataCategory, errCategory] = await tryCatch(condition);

  if (errCategory && !dataCategory) {
    throw new Error('Error no controlado buscando las categorias del menu, favor verificar.');
  }

  return dataCategory.map((item) => item as IMenuDigital);
};

interface PaginationOptions {
  page?: number;
  take?: number;
}

export const getMenuDigitalPage = async (
  options: PaginationOptions,
): Promise<{ totPage: number; data: IMenuDigital_DTOGet[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Crear consultas para contar total y obtener resultados
  const conditionTotal = db.select({ count: count() }).from(menuDigitalSchema);

  const condition = db
    .select(columnCondition)
    .from(menuDigitalSchema)
    .leftJoin(menuCatSchema, eq(menuCatSchema.id, menuDigitalSchema.categoryId))
    .orderBy(menuDigitalSchema.name)
    .limit(validTake)
    .offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [datamenuCat, errmenuCat] = dataResults;
  const [datamenuCatTot, errmenuCatTot] = dataTotal;

  if (errmenuCat && !datamenuCat) {
    throw new Error('Error no controlado buscando el menu, favor verificar.');
  }

  if (errmenuCatTot && !datamenuCatTot) {
    throw new Error('Error no controlado buscando la cantidad del menu, favor verificar.');
  }

  const totalCount = Number(datamenuCatTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  return { totPage: totalPages, data: datamenuCat.map((item) => item as IMenuDigital_DTOGet) };
};

export const getMenuDigitalbyId = async (id: string): Promise<IMenuDigital_DTOGet> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, del menu no es valida, favor verificar.`);

  const [dataMenuDigital, errMenuDigital] = await tryCatch(
    db
      .select(columnCondition)
      .from(menuDigitalSchema)
      .leftJoin(menuCatSchema, eq(menuCatSchema.id, menuDigitalSchema.categoryId))
      .where(eq(menuDigitalSchema.id, id)),
  );

  if (errMenuDigital && !dataMenuDigital) {
    console.error(errMenuDigital.message);
    throw new Error('Error no controlado buscando el menu digital, favor verificar.');
  }

  if (!dataMenuDigital || dataMenuDigital.length === 0) {
    throw new Error('Menu digital no localizado');
  }

  return dataMenuDigital[0] as IMenuDigital_DTOGet;
};

export const getMenuDigitalRecipePage = async (
  options: PaginationOptions,
): Promise<{ totPage: number; data: IMenuDigital_Recipe[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Crear consultas para contar total y obtener resultados
  const conditionTotal = db.select({ count: count() }).from(menuDigitalSchema);

  const condition = db
    .select(columnConditionRecipe)
    .from(menuDigitalSchema)
    .leftJoin(menuCatSchema, eq(menuCatSchema.id, menuDigitalSchema.categoryId))
    .leftJoin(recipeSchema, eq(recipeSchema.menuDigitalId, menuDigitalSchema.id))
    .orderBy(menuDigitalSchema.name)
    .limit(validTake)
    .offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [datamenuRecipe, errmenuRecipe] = dataResults;
  const [datamenuRecipeTot, errmenuRecipeTot] = dataTotal;

  if (errmenuRecipe && !datamenuRecipe) {
    throw new Error('Error no controlado buscando el menu, favor verificar.');
  }

  if (errmenuRecipeTot && !datamenuRecipeTot) {
    throw new Error('Error no controlado buscando la cantidad del menu, favor verificar.');
  }

  const totalCount = Number(datamenuRecipeTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  return { totPage: totalPages, data: datamenuRecipe.map((item) => item as IMenuDigital_Recipe) };
};

export const getMenuDigitalbyCategoryId = async (id: string): Promise<IMenuDigital_DTOGet[]> => {
  if (id.length <= 0) return [] as IMenuDigital_DTOGet[];
  if (!isValidUUID(id)) throw new Error(`El ${id}, del menu no es valida, favor verificar.`);

  const [dataMenuDigital, errMenuDigital] = await tryCatch(
    db
      .select(columnCondition)
      .from(menuDigitalSchema)
      .leftJoin(menuCatSchema, eq(menuCatSchema.id, menuDigitalSchema.categoryId))
      .where(eq(menuDigitalSchema.categoryId, id))
      .orderBy(menuDigitalSchema.name),
  );

  if (errMenuDigital && !dataMenuDigital) {
    console.error(errMenuDigital.message);
    throw new Error('Error no controlado buscando el menu digital, favor verificar.');
  }

  if (!dataMenuDigital || dataMenuDigital.length === 0) {
    throw new Error('Menu digital no localizado');
  }

  // const [dataMenuImage, errMenuImage] = await tryCatch(
  //     db
  //       .select(columnCondition)
  //       .from(menuDigitalSchema)
  //       .leftJoin(menuCatSchema, eq(menuCatSchema.id, menuDigitalSchema.categoryId))
  //       .where(eq(menuDigitalSchema.categoryId, id))
  //       .orderBy(menuDigitalSchema.name),
  //   );

  return dataMenuDigital as IMenuDigital_DTOGet[];
};
