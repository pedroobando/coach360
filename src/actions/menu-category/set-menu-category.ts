'use server';

import { db, eq } from '@/db';
import { IMenuCategory } from '@/interfaces';
import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';

import { capitalizeWords, isValidUUID, tryCatch } from '@/utils';
import { getMenuCategorybyId } from './get-menu-category';

export const setMenuCategory = async (menuCat: IMenuCategory): Promise<IMenuCategory> => {
  const { id } = menuCat;

  if (!isValidUUID(id)) throw new Error(`El ${id}, de la category de menu digital no es valida, favor verificar.`);

  const [dataFind, errorFind] = await tryCatch(getMenuCategorybyId(id));

  if (!dataFind && errorFind) {
    throw new Error(errorFind.message);
  }

  menuCat.name = capitalizeWords(menuCat.name);

  const [dataResult, errResult] = await tryCatch(
    db.update(menuCatSchema).set(menuCat).where(eq(menuCatSchema.id, id)).returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado actualizando la categoria del inventario, favor verificar.');
  }

  return dataResult[0] as IMenuCategory;
};
