'use server';

import { count, db, eq, inArray } from '@/db';

import { menuImage as menuImageSchema } from '@/db/schema/menu-image.schema';
import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';
import { IMenuImage } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

const columnCondition = {
  id: menuImageSchema.id,
  menuId: menuImageSchema.menuId,
  imagen: menuImageSchema.imagen,
  menuName: menuDigitalSchema.name,
};

// export const getMenuImagesByMenuIds = async (menuIds: string[]): Promise<IMenuImage[]> => {
//   // Validar que el arreglo no esté vacío
//   if (!menuIds || menuIds.length === 0) {
//     throw new Error('El arreglo de IDs de menú no puede estar vacío');
//   }

//   // Validar que todos los IDs sean UUID válidos
//   const invalidIds = menuIds.filter((id) => !isValidUUID(id));
//   if (invalidIds.length > 0) {
//     throw new Error(`Los siguientes IDs de menú no son válidos: ${invalidIds.join(', ')}`);
//   }

//   const promises = menuIds.map((menuId) =>
//     db
//       .select(columnCondition)
//       .from(menuImageSchema)
//       .leftJoin(menuDigitalSchema, eq(menuDigitalSchema.id, menuImageSchema.menuId))
//       .where(eq(menuImageSchema.menuId, menuId)),
//   );

//   const [data, err] = await tryCatch(Promise.all(promises));

//   if (err || !data) {
//     throw new Error('Error no controlado buscando las imágenes del menú, favor verificar.');
//   }

//   // Combinar todos los resultados
//   const allResults = data.flat();

//   // Eliminar duplicados si existen
//   const uniqueResults = allResults.filter((item, index, self) => index === self.findIndex((t) => t.id === item.id));

//   return uniqueResults.map((item) => item as IMenuImage);
// };

export const getMenuImagebyMenuId = async (id: string): Promise<IMenuImage[]> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, del menu no es válido, favor verificar.`);

  const [data, err] = await tryCatch(
    db
      .select(columnCondition)
      .from(menuImageSchema)
      .leftJoin(menuDigitalSchema, eq(menuDigitalSchema.id, menuImageSchema.menuId))
      .where(eq(menuImageSchema.menuId, id)),
  );

  if (err && !data) {
    console.error(err.message);
    throw new Error('Error no controlado buscando la imagen del menú, favor verificar.');
  }

  // if (!data || data.length === 0) {
  //   throw new Error('Imagen del menú no localizada');
  // }

  return data.map((item) => item as IMenuImage);
};

export const getMenuImagesByMenuIds = async (menuIds: string[]): Promise<IMenuImage[]> => {
  // Validar que el arreglo no esté vacío
  if (!menuIds || menuIds.length === 0) {
    throw new Error('El arreglo de IDs de menú no puede estar vacío');
  }

  // Validar que todos los IDs sean UUID válidos
  const invalidIds = menuIds.filter((id) => !isValidUUID(id));
  if (invalidIds.length > 0) {
    throw new Error(`Los siguientes IDs de menú no son válidos: ${invalidIds.join(', ')}`);
  }

  const [data, err] = await tryCatch(
    db
      .select(columnCondition)
      .from(menuImageSchema)
      .leftJoin(menuDigitalSchema, eq(menuDigitalSchema.id, menuImageSchema.menuId))
      .where(inArray(menuImageSchema.menuId, menuIds)),
  );

  if (err && !data) {
    console.error(err.message);
    throw new Error('Error no controlado buscando las imagenes del menú, favor verificar.');
  }

  // if (!data || data.length === 0) {
  //   throw new Error('Imagen del menú no localizada');
  // }

  // Combinar todos los resultados
  // const allResults = data.flat();

  // Eliminar duplicados si existen
  // const uniqueResults = allResults.filter((item, index, self) => index === self.findIndex((t) => t.id === item.id));

  return data.map((item) => item as IMenuImage);
};

export const getMenuImagebyId = async (id: string): Promise<IMenuImage> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, de la imagen no es válido, favor verificar.`);

  const [data, err] = await tryCatch(
    db
      .select(columnCondition)
      .from(menuImageSchema)
      .leftJoin(menuDigitalSchema, eq(menuDigitalSchema.id, menuImageSchema.menuId))
      .where(eq(menuImageSchema.id, id)),
  );

  if (err && !data) {
    console.error(err.message);
    throw new Error('Error no controlado buscando la imagen del menú, favor verificar.');
  }

  if (!data || data.length === 0) {
    throw new Error('Imagen del menú no localizada');
  }

  return data[0] as IMenuImage;
};
