export interface IRecipe {
  id: string;
  menuDigitalId: string;
  preparationMode?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRecipe_DTOGet extends IRecipe {
  menuDigitalName: string;
}

export interface IRecipeIngredient {
  id: string;
  recipeId: string;
  ingredientId: string;
  quantity: number;
  unit: string;
  loss: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IRecipeIngredient_DTOGet extends IRecipeIngredient {
  ingredientName: string;
  ingredientUnit: string;
  currentStock: number;
}

export interface IRecipeWithIngredients extends IRecipe {
  ingredients: IRecipeIngredient_DTOGet[];
}
