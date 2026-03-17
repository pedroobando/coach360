export { signInAction } from '@/actions/auth/signin-action';
export { signOutAction } from '@/actions/auth/signout-action';
export { signUpAction } from '@/actions/auth/signup-action';

//INFO: MinIO Server Actions
export { createBucket } from '@/actions/minio/create-bucket';
export { dnloadFileFromR2 } from '@/actions/minio/download-file';
export { delFileFromR2 } from '@/actions/minio/remove-file';
export { uploadFileToR2 } from '@/actions/minio/upload-file';

//INFO: Users Server Action
export { getUsersAll, getUserbyEmail, getUserbyId, getUsersPage } from '@/actions/users/get-user';
// export { getUserById } from '@/actions/users/get-user-by-id';
// export { getUserByEmail } from '@/actions/users/get-user-by-email';
export { setUserRole } from '@/actions/users/set-user-role';

//INFO: Inventory & Inventory-category Server Action
export { delInventory } from '@/actions/inventory/del-inventory';
export { delInventoryCategory } from '@/actions/inventory-category/del-inventory-category';
export { getInventoryAll, getInventoryPage, getInventorybyId } from '@/actions/inventory/get-inventory';
export {
  getInventoryCategorAll,
  getInventoryCategorybyId,
  getInventoryCategoryPage,
} from '@/actions/inventory-category/get-inventory-category';
export { insInventory } from '@/actions/inventory/ins-inventory';
export { insInventoryCategory } from '@/actions/inventory-category/ins-inventory-category';
export { setInventory } from '@/actions/inventory/set-inventory';
export { setInventoryCategory } from '@/actions/inventory-category/set-inventory-category';

//INFO: Customer o clientes Server actions
export { delCustomer } from '@/actions/customer/del-customer';
export { getCustomerAll, getCustomerPage, getCustomerbyId } from '@/actions/customer/get-customer';
export { insCustomer } from '@/actions/customer/ins-customer';
export { setCustomer } from '@/actions/customer/set-customer';

// INFO: MenuDigital
export {
  getMenuDigitalAll,
  getMenuDigitalPage,
  getMenuDigitalbyId,
  getMenuDigitalbyCategoryId,
} from '@/actions/menu-digital/get-menu-digital';
export { delMenuDigital } from '@/actions/menu-digital/del-menu-digital';
export { insMenuDigital } from '@/actions/menu-digital/ins-menu-digital';
export { setMenuDigital } from '@/actions/menu-digital/set-menu-digital';

// INFO: Category
export {
  getMenuCategoryAll,
  getMenuCategoryPage,
  getMenuCategorybyId,
  getMenuCategory,
} from '@/actions/menu-category/get-menu-category';
export { delMenuCategory } from '@/actions/menu-category/del-menu-category';
export { insMenuCategory } from '@/actions/menu-category/ins-menu-category';
export { setMenuCategory } from '@/actions/menu-category/set-menu-category';

export { getMenuImagebyId, getMenuImagesByMenuIds, getMenuImagebyMenuId } from '@/actions/menu-image/get-menu-image';
export { delMenuImage } from '@/actions/menu-image/del-menu-image';
export { insMenuImage } from '@/actions/menu-image/ins-menu-image';
export { setMenuImage } from '@/actions/menu-image/set-menu-image';
