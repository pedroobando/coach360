'use server';

import { count, db, eq } from '@/db';
import { customers as customerSchema } from '@/db/schema/customers.schema';
import { ICustomer } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

interface PaginationOptions {
  page?: number;
  take?: number;
  // onlyActive: boolean;
}

export const getCustomerAll = async (): Promise<ICustomer[]> => {
  // const condition = onlyActive
  // db.select().from(customerSchema).orderBy(customerSchema.name);

  const [dataCustomer, errCustomer] = await tryCatch(db.select().from(customerSchema).orderBy(customerSchema.name));

  if (errCustomer && !dataCustomer) {
    throw new Error('Error no controlado buscando los clientes, favor verificar.');
  }

  return dataCustomer.map((item) => item as ICustomer);
};

export const getCustomerPage = async (options: PaginationOptions): Promise<{ totPage: number; data: ICustomer[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Construir condiciones reutilizables
  // const conditions = [];
  // if (onlyActive) conditions.push(eq(customerSchema.isActive, onlyActive));

  // Crear consultas con las condiciones aplicadas
  const conditionTotal = db.select({ count: count() }).from(customerSchema);

  const condition = db.select().from(customerSchema).orderBy(customerSchema.name).limit(validTake).offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [dataCustomer, errCustomer] = dataResults;
  const [dataCustomerTot, errCustomerTot] = dataTotal;

  if (errCustomer && !dataCustomer) {
    throw new Error('Error no controlado buscando los clientes, favor verificar.');
  }

  if (errCustomerTot && !dataCustomerTot) {
    throw new Error('Error no controlado buscando la cantidad de clientes, favor verificar.');
  }

  const totalCount = Number(dataCustomerTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  return { totPage: totalPages, data: dataCustomer.map((item) => item as ICustomer) };
};

export const getCustomerbyId = async (id: string): Promise<ICustomer> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, no es valido, favor verificar.`);

  const [dataCustomer, errCustomer] = await tryCatch(db.select().from(customerSchema).where(eq(customerSchema.id, id)));

  if (errCustomer && !dataCustomer) {
    console.error(errCustomer.message);
    throw new Error('Error no controlado buscando el cliente, favor verificar.');
  }

  if (!dataCustomer || dataCustomer.length === 0) {
    throw new Error('Cliente no encontrado');
  }

  return dataCustomer[0] as ICustomer;
};
