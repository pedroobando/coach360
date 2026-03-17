'use server';

import { count, db, eq } from '@/db';
import { inventory as inventorySchema } from '@/db/schema/inventory.schema';
import { inventoryCategories as inventoryCatSchema } from '@/db/schema/inventory-categories.schema';
import { IInventory_DTOGet } from '@/interfaces';

import { isValidUUID, tryCatch } from '@/utils';

const columnCondition = {
  id: inventorySchema.id,
  name: inventorySchema.name,
  unit: inventorySchema.unit,
  // quantity: inventorySchema.quantity,
  minQuantity: inventorySchema.minQuantity,
  isActive: inventorySchema.isActive,
  categoryId: inventorySchema.categoryId,
  categoryName: inventoryCatSchema.name,
  createdAt: inventorySchema.createdAt,
};

export const getInventoryAll = async (onlyActive: boolean = true): Promise<IInventory_DTOGet[]> => {
  const condition = onlyActive
    ? db
        .select(columnCondition)
        .from(inventorySchema)
        .leftJoin(inventoryCatSchema, eq(inventorySchema.categoryId, inventoryCatSchema.id))
        .where(eq(inventorySchema.isActive, onlyActive))
        .orderBy(inventorySchema.name)
    : db
        .select(columnCondition)
        .from(inventorySchema)
        .leftJoin(inventoryCatSchema, eq(inventorySchema.categoryId, inventoryCatSchema.id))
        .where(eq(inventorySchema.isActive, onlyActive))
        .orderBy(inventorySchema.name);

  const [dataInventory, errInventory] = await tryCatch(condition);

  if (errInventory && !dataInventory) {
    console.error(errInventory.message);
    throw new Error('Error no controlado buscando productos de inventario, favor verificar.');
  }

  return dataInventory.map((item) => item as IInventory_DTOGet);
};

interface PaginationOptions {
  page?: number;
  take?: number;
}

export const getInventoryPage = async (
  options: PaginationOptions,
): Promise<{ totPage: number; data: IInventory_DTOGet[] }> => {
  const { page = 1, take = 12 } = options;

  const validPage = Math.max(1, Math.floor(page));
  const validTake = Math.max(1, Math.min(Math.floor(take), 100));
  const offset = (validPage - 1) * validTake;

  // Crear consultas para contar total y obtener resultados
  const conditionTotal = db.select({ count: count() }).from(inventorySchema);

  const condition = db
    .select(columnCondition)
    .from(inventorySchema)
    .leftJoin(inventoryCatSchema, eq(inventorySchema.categoryId, inventoryCatSchema.id))
    .orderBy(inventorySchema.name)
    .limit(validTake)
    .offset(offset);

  const [dataTotal, dataResults] = await Promise.all([tryCatch(conditionTotal), tryCatch(condition)]);

  const [dataInventory, errInventory] = dataResults;
  const [dataInventoryTot, errInventoryTot] = dataTotal;

  if (errInventory && !dataInventory) {
    console.error(`getInventoryPage()`, errInventory.message);
    throw new Error('Error no controlado buscando los productos del inventario, favor verificar.');
  }

  if (errInventoryTot && !dataInventoryTot) {
    console.error(`getInventoryPage()`, errInventoryTot.message);
    throw new Error('Error no controlado buscando la cantidad del inventario, favor verificar.');
  }

  const totalCount = Number(dataInventoryTot[0]?.count || 0);
  const totalPages = Math.ceil(totalCount / validTake);

  // console.log(dataInventory[0].categoryName);

  return { totPage: totalPages, data: dataInventory.map((item) => item as IInventory_DTOGet) };
};

export const getInventorybyId = async (id: string): Promise<IInventory_DTOGet> => {
  if (!isValidUUID(id)) throw new Error(`El ${id}, del producto de inventario no es valido, favor verificar.`);

  const [dataInvent, errInvent] = await tryCatch(
    db
      .select(columnCondition)
      .from(inventorySchema)
      .leftJoin(inventoryCatSchema, eq(inventorySchema.categoryId, inventoryCatSchema.id))
      .where(eq(inventorySchema.id, id)),
  );

  if (errInvent && !dataInvent) {
    console.error(errInvent.message);
    throw new Error('Error no controlado buscando el producto en el inventario, favor verificar.');
  }

  if (!dataInvent || dataInvent.length === 0) {
    throw new Error('Producto de inventario no encontrado');
  }

  return dataInvent[0] as IInventory_DTOGet;
};
