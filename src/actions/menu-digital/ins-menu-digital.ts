'use server';

import { db } from '@/db';
import { IMenuDigital } from '@/interfaces';
import { menuDigitals as menuDigitalSchema } from '@/db/schema/menu-digital.schema';

import { capitalizeWords, tryCatch } from '@/utils';

export const insMenuDigital = async (menuDigital: IMenuDigital): Promise<IMenuDigital> => {
  const { id, ...menuDigRest } = menuDigital;

  menuDigRest.name = capitalizeWords(menuDigRest.name);
  const [dataResult, errResult] = await tryCatch(db.insert(menuDigitalSchema).values(menuDigRest).returning());

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error(`Problemas al crear el menu ${menuDigital.name}, favor verificar.`);
  }

  return dataResult[0] as IMenuDigital;
};
