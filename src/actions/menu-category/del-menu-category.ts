'use server';

import { count, db, eq } from '@/db';
import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';
import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';
import { getMenuCategorybyId } from './get-menu-category';
import { isValidUUID, tryCatch } from '@/utils';

export const delMenuCategory = async (id: string): Promise<boolean> => {
  if (!isValidUUID(id)) throw new Error('El id de la categoria del menu digital no es valido y es requerido');

  const [dataMenuCat, errorMenuCat] = await tryCatch(getMenuCategorybyId(id));
  if (errorMenuCat) {
    throw new Error(errorMenuCat.message);
  }

  if (!dataMenuCat) {
    throw new Error('La categoria del menu digital no existe, favor verificar');
  }

  // Buscar si existen productos asociados a esta categoria en el inventario.
  const [dataCountMenus, errorCountMenus] = await tryCatch(
    db.select({ count: count() }).from(menuDigitalSchema).where(eq(menuDigitalSchema.categoryId, dataMenuCat.id)),
  );

  if (errorCountMenus) {
    console.error(`delMenuCategory(${id})`, errorCountMenus.message);
    throw new Error(
      `Se produjo un error intentado buscar, los productos asociados a la categoria ${dataMenuCat.name}. Favor verificar.`,
    );
  }

  if (dataCountMenus[0].count >= 1) {
    throw new Error(
      `No se puede eliminar la categoria ${dataMenuCat.name}, tiene una cantidad de ${dataCountMenus.length}, menu(s) asociados. Favor verificar.`,
    );
  }

  // Una vez verificado que no existen productos asociados a la categoria, se procede a eliminar
  const [dataRemoveMenuCat, errorRemoveMenuCat] = await tryCatch(
    db.delete(menuCatSchema).where(eq(menuCatSchema.id, dataMenuCat.id)),
  );

  if (errorRemoveMenuCat) {
    console.error(`delMenuCategory(${id})`, errorRemoveMenuCat.message);
    throw new Error(`Se produjo un error intentado eliminar la categoria ${dataMenuCat.name}. Favor verificar.`);
  }

  if (!dataRemoveMenuCat) return false;

  return true;
};
