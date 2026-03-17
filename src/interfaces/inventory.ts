export interface IInventoryCategory {
  id: string;
  name: string; // pago movil, tarjeta de debito, etc.
  description: string | null; // detalles de la cuenta.
  isNutritional: boolean;
  createdAt: Date;
  updatedAt: Date;
}



export interface IInventory {
  id: string;
  name: string;
  unit: string;
  // quantity: number;
  minQuantity: number;
  // type: string;
  isActive: boolean;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IInventory_DTOGet extends IInventory {
  categoryName: string;
}
