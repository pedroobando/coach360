'use server';

import { db } from '@/db';
import { IMenuCategory } from '@/interfaces';
import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';

import { capitalizeWords, tryCatch } from '@/utils';

export const insMenuCategory = async (menuCat: IMenuCategory): Promise<IMenuCategory> => {
  const { id, ...menuCatRest } = menuCat;

  menuCatRest.name = capitalizeWords(menuCatRest.name);
  const [dataResult, errResult] = await tryCatch(db.insert(menuCatSchema).values(menuCatRest).returning());

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error(`Problemas al crear la categoria ${menuCat.name}, favor verificar.`);
  }

  return dataResult[0] as IMenuCategory;
};
