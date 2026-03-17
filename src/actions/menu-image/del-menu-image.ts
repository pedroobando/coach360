'use server';

import { db, eq } from '@/db';

import { menuImage as menuImageSchema } from '@/db/schema/menu-image.schema';

import { isValidUUID, tryCatch } from '@/utils';

export const delMenuImage = async (id: string): Promise<void> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, de la imagen no es válido, favor verificar.`);

  const [result, error] = await tryCatch(
    db
      .delete(menuImageSchema)
      .where(eq(menuImageSchema.id, id))
      .returning(),
  );

  if (error) {
    console.error('Error eliminando la imagen del menú:', error.message);
    throw new Error('Error no controlado eliminando la imagen del menú, favor verificar.');
  }

  if (!result || result.length === 0) {
    throw new Error('Imagen del menú no encontrada para eliminar');
  }
};