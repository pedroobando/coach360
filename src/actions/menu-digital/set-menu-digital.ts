'use server';

import { db, eq } from '@/db';
import { IMenuDigital } from '@/interfaces';
import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';

import { capitalizeWords, isValidUUID, tryCatch } from '@/utils';
import { getMenuDigitalbyId } from './get-menu-digital';

export const setMenuDigital = async (menuDigital: IMenuDigital): Promise<IMenuDigital> => {
  const { id } = menuDigital;

  if (!isValidUUID(id)) throw new Error(`El ${id}, del menu digital no es valido, favor verificar.`);

  const [dataFind, errorFind] = await tryCatch(getMenuDigitalbyId(id));

  if (!dataFind && errorFind) {
    throw new Error(errorFind.message);
  }

  menuDigital.name = capitalizeWords(menuDigital.name);

  const [dataResult, errResult] = await tryCatch(
    db.update(menuDigitalSchema).set(menuDigital).where(eq(menuDigitalSchema.id, id)).returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado actualizando el menu digital, favor verificar.');
  }

  return dataResult[0] as IMenuDigital;
};
