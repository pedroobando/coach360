'use server';

import { count, db, eq } from '@/db';
import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';
import { IMenuCategory, IMenuCategory_GetMenu } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

export const getMenuCategoryAll = async (onlyActive: boolean = true): Promise<IMenuCategory[]> => {
  const condition = onlyActive
    ? db.select().from(menuCatSchema).where(eq(menuCatSchema.isActive, onlyActive)).orderBy(menuCatSchema.name)
    : db.select().from(menuCatSchema).orderBy(menuCatSchema.name);

  const [dataCategory, errCategory] = await tryCatch(condition);

  if (errCategory) {
    throw new Error('Error no controlado buscando las categorias del menu, favor verificar..');
  }

  return dataCategory.map((item) => item as IMenuCategory);
};

export const getMenuCategory = async (): Promise<IMenuCategory_GetMenu[]> => {
  const condition = db
    .select()
    .from(menuCatSchema)
    .where(eq(menuCatSchema.isActive, true))
    .orderBy(menuCatSchema.orderInMenu);

  const [dataCategory, errCategory] = await tryCatch(condition);

  if (errCategory && !dataCategory) {
    throw new Error('Error no controlado buscando las categorias del menu, favor verificar.');
  }

  return dataCategory.map((item) => item as IMenuCategory_GetMenu);
};

interface PaginationOptions {
  page?: number;
  take?: number;
}

export const getMenuCategoryPage = async (
  options: PaginationOptions,
): Promise<{ totPage: number; data: IMenuCategory[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Crear consultas para contar total y obtener resultados
  const conditionTotal = db.select({ count: count() }).from(menuCatSchema);

  const condition = db.select().from(menuCatSchema).orderBy(menuCatSchema.name).limit(validTake).offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [datamenuCat, errmenuCat] = dataResults;
  const [datamenuCatTot, errmenuCatTot] = dataTotal;

  if (errmenuCat && !datamenuCat) {
    throw new Error('Error no controlado buscando las categorias de menu, favor verificar.');
  }

  if (errmenuCatTot && !datamenuCatTot) {
    throw new Error('Error no controlado buscando la cantidad de categorias del menu, favor verificar.');
  }

  const totalCount = Number(datamenuCatTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  return { totPage: totalPages, data: datamenuCat.map((item) => item as IMenuCategory) };
};

export const getMenuCategorybyId = async (id: string): Promise<IMenuCategory> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, de la categoria del menu no es valida, favor verificar.`);

  const [dataMenuCat, errMenuCat] = await tryCatch(db.select().from(menuCatSchema).where(eq(menuCatSchema.id, id)));

  if (errMenuCat && !dataMenuCat) {
    console.error(errMenuCat.message);
    throw new Error('Error no controlado buscando la categoria del menu digial, favor verificar.');
  }

  if (!dataMenuCat || dataMenuCat.length === 0) {
    throw new Error('Categoria de menu digital no localizada');
  }

  return dataMenuCat[0] as IMenuCategory;
};
