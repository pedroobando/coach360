export type { ICustomer } from './customer';
export type { IPayment, IPaymentMethod } from './payment';

export type {
  IReservation,
  IReservation_DTOGet,
  IReservationPayment,
  IReservationPayment_DTOIns,
  IReservationPayment_DTOUpd,
  ITableAvailability,
  IReservationPaymentDetail,
} from './reservation';

export type { IPlace } from './place';
export type { ITable, ITable_Place } from './table';
export type { IUser } from './user';

export type { IInventory, IInventoryCategory, IInventory_DTOGet } from './inventory';

export type {
  IMenuCategory,
  IMenuDigital,
  IMenuDigital_DTOGet,
  IMenuDigital_Recipe,
  IMenuImage,
  IRestaurantInfo,
  IMenuCategory_GetMenu,
  IMenuDigital_GetMenu,
} from './menudigital';

export type {
  IRecipe,
  IRecipe_DTOGet,
  IRecipeIngredient,
  IRecipeIngredient_DTOGet,
  IRecipeWithIngredients,
} from './recipe';
