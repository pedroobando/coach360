'use server';

import { db, eq } from '@/db';
import { IInventoryCategory } from '@/interfaces';
import { inventoryCategories as inventoryCatSchema } from '@/db/schema/inventory-categories.schema';

import { capitalizeWords, isValidUUID, tryCatch } from '@/utils';
import { getInventoryCategorybyId } from './get-inventory-category';

export const setInventoryCategory = async (inventoryCat: IInventoryCategory): Promise<IInventoryCategory> => {
  const { id } = inventoryCat;

  if (!isValidUUID(id)) throw new Error(`El ${id}, de la Category de inventario no es valido, favor verificar.`);

  const [dataFind, errorFind] = await tryCatch(getInventoryCategorybyId(id));

  if (!dataFind && errorFind) {
    throw new Error(errorFind.message);
  }

  inventoryCat.name = capitalizeWords(inventoryCat.name);

  const [dataResult, errResult] = await tryCatch(
    db.update(inventoryCatSchema).set(inventoryCat).where(eq(inventoryCatSchema.id, id)).returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado actualizando la categoria del inventario, favor verificar.');
  }

  return dataResult[0] as IInventoryCategory;
};
