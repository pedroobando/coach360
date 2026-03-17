'use server';

import { db, eq } from '@/db';
// import { menuCategories as menuCatSchema } from '@/db/schema/menu-categories.schema';
import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';
import { getMenuDigitalbyId } from './get-menu-digital';
import { isValidUUID, tryCatch } from '@/utils';

export const delMenuDigital = async (id: string): Promise<boolean> => {
  if (!isValidUUID(id)) throw new Error('El id del menu digital no es valido y es requerido');

  const [dataMenuCat, errorMenuCat] = await tryCatch(getMenuDigitalbyId(id));
  if (errorMenuCat) {
    console.error(errorMenuCat.message);
    throw new Error('Problemas al buscar el menu digital, favor verificar');
  }

  if (!dataMenuCat) {
    throw new Error('El menu digital no existe, favor verificar');
  }

  // Buscar si existen productos asociados a esta categoria en el inventario.
  // const [dataCountMenus, errorCountMenus] = await tryCatch(
  //   db.select({ count: count() }).from(menuDigitalSchema).where(eq(menuDigitalSchema.categoryId, dataMenuCat.id)),
  // );

  // if (errorCountMenus) {
  //   console.error(`delMenuCategory(${id})`, errorCountMenus.message);
  //   throw new Error(
  //     `Se produjo un error intentado buscar, los productos asociados a la categoria ${dataMenuCat.name}. Favor verificar.`,
  //   );
  // }

  // if (dataCountMenus[0].count >= 1) {
  //   throw new Error(
  //     `No se puede eliminar la categoria ${dataMenuCat.name}, tiene una cantidad de ${dataCountMenus.length}, menu(s) asociados. Favor verificar.`,
  //   );
  // }

  // Una vez verificado que no existen productos asociados a la categoria, se procede a eliminar
  const [dataRemoveMenu, errorRemoveMenu] = await tryCatch(
    db.delete(menuDigitalSchema).where(eq(menuDigitalSchema.id, dataMenuCat.id)),
  );

  if (errorRemoveMenu) {
    console.error(`delMenuDigital(${id})`, errorRemoveMenu.message);
    throw new Error(`Se produjo un error intentado eliminar el menu ${dataMenuCat.name}. Favor verificar.`);
  }

  if (!dataRemoveMenu) return false;

  return true;
};
