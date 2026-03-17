'use server';

import { db } from '@/db';

import { menuImage as menuImageSchema } from '@/db/schema/menu-image.schema';
import { IMenuImage } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

// Mantener para compatibilidad - inserta una imagen individual
export const insMenuImage = async (menuImage: IMenuImage[]): Promise<IMenuImage> => {
  // const { menuId, imagen } = menuImage;
  const pepe = menuImage.map(({ id, ...restTemp }) => restTemp);
  const [result, error] = await tryCatch(db.insert(menuImageSchema).values(pepe).returning());

  if (error) {
    console.error('Error creando la imagen del menú:', error.message);
    throw new Error('Error no controlado creando la imagen del menú, favor verificar.');
  }

  return result[0] as IMenuImage;
};
