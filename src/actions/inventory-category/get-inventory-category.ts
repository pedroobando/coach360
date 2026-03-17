'use server';

import { count, db, eq } from '@/db';
import { inventoryCategories as inventoryCatSchema } from '@/db/schema/inventory-categories.schema';
// import { reservations as reservationSchema } from '@/db/schema/reservations.schema';
// import { customers as customerSchema } from '@/db/schema/customers.schema';
import { IInventoryCategory } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

export const getInventoryCategorAll = async (): Promise<IInventoryCategory[]> => {
  const [dataInventoryCat, errInventoryCat] = await tryCatch(
    db.select().from(inventoryCatSchema).orderBy(inventoryCatSchema.name),
  );

  if (errInventoryCat && !dataInventoryCat) {
    throw new Error('Error no controlado buscando las categorias de inventario, favor verificar.');
  }

  return dataInventoryCat.map((item) => item as IInventoryCategory);
};

interface PaginationOptions {
  page?: number;
  take?: number;
}

export const getInventoryCategoryPage = async (
  options: PaginationOptions,
): Promise<{ totPage: number; data: IInventoryCategory[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Crear consultas para contar total y obtener resultados
  const conditionTotal = db.select({ count: count() }).from(inventoryCatSchema);

  const condition = db
    .select()
    .from(inventoryCatSchema)
    .orderBy(inventoryCatSchema.name)
    .limit(validTake)
    .offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [dataInventoryCat, errInventoryCat] = dataResults;
  const [dataInventoryCatTot, errInventoryCatTot] = dataTotal;

  if (errInventoryCat && !dataInventoryCat) {
    throw new Error('Error no controlado buscando las categorias del inventario, favor verificar.');
  }

  if (errInventoryCatTot && !dataInventoryCatTot) {
    throw new Error('Error no controlado buscando la cantidad de categorias del inventario, favor verificar.');
  }

  const totalCount = Number(dataInventoryCatTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  return { totPage: totalPages, data: dataInventoryCat.map((item) => item as IInventoryCategory) };
};

export const getInventoryCategorybyId = async (id: string): Promise<IInventoryCategory> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, de la categoria del inventario no es valido, favor verificar.`);

  const [dataInventCat, errInventCat] = await tryCatch(
    db.select().from(inventoryCatSchema).where(eq(inventoryCatSchema.id, id)),
  );

  if (errInventCat && !dataInventCat) {
    console.error(errInventCat.message);
    throw new Error('Error no controlado buscando la categoria del inventario, favor verificar.');
  }

  if (!dataInventCat || dataInventCat.length === 0) {
    throw new Error('Categoria de inventario no encontrada');
  }

  return dataInventCat[0] as IInventoryCategory;
};
