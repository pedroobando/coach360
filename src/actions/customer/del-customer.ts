'use server';

import { db, eq } from '@/db';
import { customers as customerSchema } from '@/db/schema/customers.schema';
import { isValidUUID, tryCatch } from '@/utils';

import { getCustomerbyId } from './get-customer';

export const delCustomer = async (id: string) => {
  if (!isValidUUID(id)) throw new Error('El id del cliente no es valido y es requerido');

  const [dataCustomer, errorCustomer] = await tryCatch(getCustomerbyId(id));
  if (errorCustomer) {
    throw new Error(errorCustomer.message);
  }

  const [dataRemove, errorRemove] = await tryCatch(
    db.delete(customerSchema).where(eq(customerSchema.id, dataCustomer.id)),
  );

  if (errorRemove && !dataRemove) throw new Error(errorRemove.message);
  return true;
};
