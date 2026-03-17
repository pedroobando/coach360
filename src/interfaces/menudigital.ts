export interface IMenuCategory {
  id: string;
  name: string;
  description: string | null;
  orderInMenu: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMenuDigital {
  id: string;
  name: string;
  description: string | null;
  price: number;
  categoryId: string;
  badges: string[]; // ← AGREGADO: Array simple de strings
  isSuggestion: boolean;
  isCustomMenu: boolean;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMenuDigital_DTOGet extends IMenuDigital {
  categoryName: string;
}

export interface IMenuDigital_Recipe {
  id: string;
  recipeId: string;
  menuDigitalName: string;
  isAvailable: boolean;
  categoryId: string;
  categoryName: string;
  preparationMode: string;
  createdAt: Date;
}

export interface IMenuImage {
  id: string;
  menuId: string;
  imagen: string;
  // createdAt: Date;
  // updatedAt: Date;
}

export interface IRestaurantInfo {
  name: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  zoom: number;
  phone: string;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  facilities: string[];
  images: string[];
}

export interface IMenuCategory_GetMenu {
  id: string;
  name: string;
  description: string | null;
  orderInMenu: number;
}

export interface IMenuDigital_GetMenu {
  id: string;
  name: string;
  description: string | null;
  price: number;
  categoryId: string;
  categoryName: string;
  badges: string[]; // ← AGREGADO: Array simple de strings
  images: string[];
  isSuggestion: boolean;
  isCustomMenu: boolean;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}
