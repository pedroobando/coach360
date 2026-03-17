'use server';

import { db, eq } from '@/db';
import { IInventory } from '@/interfaces';
import { inventory as inventorySchema } from '@/db/schema/inventory.schema';

import { capitalizeWords, isValidUUID, tryCatch } from '@/utils';
import { getInventorybyId } from './get-inventory';

export const setInventory = async (inventory: IInventory): Promise<IInventory> => {
  const { id } = inventory;
  if (!isValidUUID(id)) throw new Error(`El ${id}, del producto de inventario no es valido, favor verificar.`);

  const [dataFind, errorFind] = await tryCatch(getInventorybyId(id));

  if (!dataFind && errorFind) {
    console.error(`setInvetory(${id})`, errorFind.message);
    throw new Error(
      `Se producjo un problema, no contrale buscando el producto ${id} en el inventario, favor verificar.`,
    );
  }

  if (!dataFind.id) {
    throw new Error(`El producto no fue encontrado, favor verificar.`);
  }

  inventory.name = capitalizeWords(inventory.name);

  const [dataResult, errResult] = await tryCatch(
    db.update(inventorySchema).set(inventory).where(eq(inventorySchema.id, dataFind.id)).returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado actualizando el producto en el inventario, favor verificar.');
  }

  return dataResult[0] as IInventory;
};
