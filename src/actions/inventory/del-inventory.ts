'use server';

import { db, eq } from '@/db';
import { inventory as inventorySchema } from '@/db/schema/inventory.schema';
import { isValidUUID, tryCatch } from '@/utils';
import { getInventorybyId } from './get-inventory';

export const delInventory = async (id: string): Promise<boolean> => {
  if (!isValidUUID(id)) throw new Error('El id del producto en inventario no es valido y es requerido');

  const [dataInventory, errorInventory] = await tryCatch(getInventorybyId(id));
  if (errorInventory) {
    console.error(`delInventory(${id})`, errorInventory.message);
    throw new Error(`Se produjo un problema al intentar eliminar el producto ${id}`);
  }

  if (!dataInventory.id) {
    throw new Error('El producto no existe en el inventario, favor verificar');
  }

  // Una vez verificado que no existen productos asociados a la categoria, se procede a eliminar
  const [dataRemoveInvent, errorRemoveInvent] = await tryCatch(
    db.delete(inventorySchema).where(eq(inventorySchema.id, dataInventory.id)),
  );

  if (errorRemoveInvent) {
    console.error(`delInventory(${id})`, errorRemoveInvent.message);
    throw new Error(`Se produjo un error intentado eliminar el producto ${dataInventory.name}. Favor verificar.`);
  }

  if (!dataRemoveInvent) return false;

  return true;
};
