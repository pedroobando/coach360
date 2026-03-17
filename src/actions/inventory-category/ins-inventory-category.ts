'use server';

import { db } from '@/db';
import { IInventoryCategory } from '@/interfaces';
import { inventoryCategories as inventoryCatSchema } from '@/db/schema/inventory-categories.schema';

import { capitalizeWords, tryCatch } from '@/utils';

export const insInventoryCategory = async (inventoryCat: IInventoryCategory): Promise<IInventoryCategory> => {
  const { name, description, isNutritional } = inventoryCat;

  const [dataResult, errResult] = await tryCatch(db.insert(inventoryCatSchema).values({
    name: capitalizeWords(name),
    description: description || null,
    isNutritional,
  }).returning());

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error(`Problemas al crear la categoria ${inventoryCat.name}, favor verificar.`);
  }

  return dataResult[0] as IInventoryCategory;
};
