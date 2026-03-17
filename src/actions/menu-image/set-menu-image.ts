'use server';

import { db, eq } from '@/db';

import { menuImage as menuImageSchema } from '@/db/schema/menu-image.schema';
import { IMenuImage } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

export const setMenuImage = async (menuImage: IMenuImage): Promise<IMenuImage> => {
  if (!isValidUUID(menuImage.id)) throw new Error(`El ${menuImage.id}, de la imagen no es válido, favor verificar.`);

  const { id, menuId, imagen } = menuImage;

  const [result, error] = await tryCatch(
    db
      .update(menuImageSchema)
      .set({
        menuId,
        imagen,
      })
      .where(eq(menuImageSchema.id, id))
      .returning(),
  );

  if (error) {
    console.error('Error actualizando la imagen del menú:', error.message);
    throw new Error('Error no controlado actualizando la imagen del menú, favor verificar.');
  }

  if (!result || result.length === 0) {
    throw new Error('Imagen del menú no encontrada para actualizar');
  }

  return result[0] as IMenuImage;
};