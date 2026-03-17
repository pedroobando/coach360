'use server';

import { db } from '@/db';
import { ICustomer } from '@/interfaces';
import { customers as customerSchema } from '@/db/schema/customers.schema';

import { tryCatch, capitalizeWords } from '@/utils';

export const insCustomer = async (customer: ICustomer) => {
  const { id, name, email, ...customerRest } = customer;

  const [dataResult, errResult] = await tryCatch(
    db
      .insert(customerSchema)
      .values({
        name: capitalizeWords(name),
        email: email?.toLowerCase(),
        ...customerRest,
      })
      .returning(),
  );

  if (!dataResult && errResult) {
    console.error(errResult.message);
    throw new Error('Error no controlado creando el cliente, favor verificar.');
  }

  return dataResult[0] as ICustomer;
};
