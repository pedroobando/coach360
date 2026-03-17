'use server';

import { db } from '@/db';
import { IInventory } from '@/interfaces';
import { inventory as inventorySchema } from '@/db/schema/inventory.schema';

import { capitalizeWords, tryCatch } from '@/utils';

export const insInventory = async (inventory: IInventory): Promise<IInventory> => {
  const { id, ...inventoryRest } = inventory;
  inventoryRest.name = capitalizeWords(inventoryRest.name);
  const [dataResult, errResult] = await tryCatch(db.insert(inventorySchema).values(inventoryRest).returning());

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado un producto en el inventario, favor verificar.');
  }

  return dataResult[0] as IInventory;
};
