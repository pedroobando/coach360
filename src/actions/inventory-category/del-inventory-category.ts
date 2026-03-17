'use server';

import { count, db, eq } from '@/db';
import { inventoryCategories as inventoryCatSchema } from '@/db/schema/inventory-categories.schema';
import { inventory as inventorySchema } from '@/db/schema/inventory.schema';
import { getInventoryCategorybyId } from './get-inventory-category';
import { isValidUUID, tryCatch } from '@/utils';

export const delInventoryCategory = async (id: string): Promise<boolean> => {
  if (!isValidUUID(id)) throw new Error('El id de la categoria del inventario no es valido y es requerido');

  const [dataInventCat, errorInventCat] = await tryCatch(getInventoryCategorybyId(id));
  if (errorInventCat) {
    throw new Error(errorInventCat.message);
  }

  if (!dataInventCat) {
    throw new Error('La categoria del inventario no existe, favor verificar');
  }

  // Buscar si existen productos asociados a esta categoria en el inventario.
  const [dataCountInvents, errorCountInvents] = await tryCatch(
    db.select({ count: count() }).from(inventorySchema).where(eq(inventorySchema.categoryId, dataInventCat.id)),
  );

  if (errorCountInvents) {
    console.error(`delInventoryCategory(${id})`, errorCountInvents.message);
    throw new Error(
      `Se produjo un error intentado buscar, en inventario los productos asociados la categoria ${dataInventCat.name}. Favor verificar.`,
    );
  }

  if (dataCountInvents[0].count >= 1) {
    throw new Error(
      `No se puede eliminar la categoria ${dataInventCat.name}, tiene una cantidad de ${dataCountInvents.length}, productos asociados. Favor verificar.`,
    );
  }

  // Una vez verificado que no existen productos asociados a la categoria, se procede a eliminar
  const [dataRemoveInventCat, errorRemoveInventCat] = await tryCatch(
    db.delete(inventoryCatSchema).where(eq(inventoryCatSchema.id, dataInventCat.id)),
  );

  if (errorRemoveInventCat) {
    console.error(`delInventoryCategory(${id})`, errorRemoveInventCat.message);
    throw new Error(`Se produjo un error intentado eliminar la categoria ${dataInventCat.name}. Favor verificar.`);
  }

  if (!dataRemoveInventCat) return false;

  return true;
};
