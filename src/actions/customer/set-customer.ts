'use server';

import { db, eq } from '@/db';
import { ICustomer } from '@/interfaces';
import { customers as customerSchema } from '@/db/schema/customers.schema';

import { isValidUUID, tryCatch, capitalizeWords } from '@/utils';
import { getCustomerbyId } from './get-customer';

export const setCustomer = async (customer: ICustomer) => {
  const { id, name, email, ...customerRest } = customer;

  if (!isValidUUID(id)) throw new Error(`El ${id}, no es valido, favor verificar.`);

  const [dataFind, errorFind] = await tryCatch(getCustomerbyId(id));

  if (!dataFind && errorFind) {
    throw new Error(errorFind.message);
  }

  const [dataResult, errResult] = await tryCatch(
    db
      .update(customerSchema)
      .set({
        ...customerRest,
        name: name ? capitalizeWords(name) : '',
        email: email ? email.toLowerCase() : '',
      })
      .where(eq(customerSchema.id, id))
      .returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado actualizando el cliente, favor verificar.');
  }

  return dataResult[0] as ICustomer;
};
