'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IMenuDigital_DTOGet, IMenuDigital_Recipe, IRecipeIngredient, IInventory_DTOGet } from '@/interfaces';
import { getMenuDigitalPage, getInventoryAll, insRecipe, setRecipe, insRecipeIngredient } from '@/actions';
import { useEffect, useState } from 'react';

const recipeSchema = z.object({
  menuDigitalId: z.string().min(1, 'Debe seleccionar un platillo'),
  preparationMode: z.string().min(10, 'Debe indicar el modo de preparacion'),
});

type RecipeFormValues = z.infer<typeof recipeSchema>;

interface UseRecipeFormProps {
  onSubmit: (data: IMenuDigital_Recipe) => void;
  initialData?: IMenuDigital_Recipe;
}

export const useRecipeForm = ({ onSubmit, initialData }: UseRecipeFormProps) => {
  const [menuItems, setMenuItems] = useState<IMenuDigital_DTOGet[]>([]);
  const [loadingMenuItems, setLoadingMenuItems] = useState(true);

  // Estado para ingredientes
  const [ingredients, setIngredients] = useState<IRecipeIngredient[]>([]);
  const [inventoryItems, setInventoryItems] = useState<IInventory_DTOGet[]>([]);
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [showIngredientsForm, setShowIngredientsForm] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<IRecipeIngredient | null>(null);

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      menuDigitalId: initialData?.id || '',
      preparationMode: initialData?.preparationMode || '',
    },
  });

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const { data: items } = await getMenuDigitalPage({ page: 1, take: 1000 }); // Obtener todos los platillos
        // Filtrar solo platillos disponibles
        const activeItems = items.filter((item) => item.isAvailable);
        setMenuItems(activeItems);
      } catch (error) {
        console.error('Error al cargar los platillos:', error);
      } finally {
        setLoadingMenuItems(false);
      }
    };

    fetchMenuItems();
  }, []);

  // Cargar productos del inventario
  useEffect(() => {
    const fetchInventoryItems = async () => {
      try {
        const items = await getInventoryAll(true); // Solo productos activos
        setInventoryItems(items);
      } catch (error) {
        console.error('Error al cargar productos del inventario:', error);
      } finally {
        setLoadingInventory(false);
      }
    };

    fetchInventoryItems();
  }, []);

  const handleSubmit = async (data: RecipeFormValues) => {
    try {
      // Validar que haya al menos un ingrediente
      if (ingredients.length === 0) {
        throw new Error('Debe agregar al menos un ingrediente a la receta');
      }

      // Crear la receta primero
      const recipeData = {
        id: initialData?.recipeId || '',
        menuDigitalId: data.menuDigitalId,
        preparationMode: data.preparationMode ?? '',
        createdAt: initialData?.createdAt ?? new Date(),
        updatedAt: new Date(),
      };

      let savedRecipe;
      if (initialData?.recipeId) {
        // Actualizar receta existente
        savedRecipe = await setRecipe(recipeData);
      } else {
        // Crear nueva receta
        savedRecipe = await insRecipe(recipeData);
      }

      // Manejar ingredientes
      if (initialData?.recipeId) {
        // Para actualización, necesitaríamos comparar y sincronizar
        // Por simplicidad, por ahora solo agregamos los nuevos
        for (const ingredient of ingredients) {
          if (ingredient.id.startsWith('temp-')) {
            // Es un ingrediente nuevo
            await insRecipeIngredient({
              ...ingredient,
              id: '',
              recipeId: savedRecipe.id,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
          }
        }
      } else {
        // Para creación, agregar todos los ingredientes
        for (const ingredient of ingredients) {
          await insRecipeIngredient({
            ...ingredient,
            id: '',
            recipeId: savedRecipe.id,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
      }

      // Crear respuesta de éxito
      const selectedItem = menuItems.find((item) => item.id === data.menuDigitalId);
      const menuItemData: IMenuDigital_Recipe = {
        id: data.menuDigitalId,
        recipeId: savedRecipe.id,
        menuDigitalName: selectedItem?.name ?? '',
        isAvailable: true,
        categoryId: selectedItem?.categoryId ?? '',
        categoryName: selectedItem?.categoryName ?? '',
        preparationMode: data.preparationMode ?? '',
        createdAt: savedRecipe.createdAt,
      };

      onSubmit(menuItemData);
    } catch (error) {
      console.error('Error al guardar la receta:', error);
      throw error;
    }
  };

  // Funciones para manejar ingredientes
  const addIngredient = (ingredient: Omit<IRecipeIngredient, 'id' | 'recipeId' | 'createdAt' | 'updatedAt'>) => {
    const newIngredient: IRecipeIngredient = {
      ...ingredient,
      id: `temp-${Date.now()}-${Math.random()}`, // ID temporal hasta que se guarde
      recipeId: '', // Se asignará cuando se cree la receta
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setIngredients(prev => [...prev, newIngredient]);
    setShowIngredientsForm(false);
  };

  const updateIngredient = (id: string, updates: Partial<IRecipeIngredient>) => {
    setIngredients(prev =>
      prev.map(ing => ing.id === id ? { ...ing, ...updates, updatedAt: new Date() } : ing)
    );
    setEditingIngredient(null);
    setShowIngredientsForm(false);
  };

  const removeIngredient = (id: string) => {
    setIngredients(prev => prev.filter(ing => ing.id !== id));
  };

  const startEditingIngredient = (ingredient: IRecipeIngredient) => {
    setEditingIngredient(ingredient);
    setShowIngredientsForm(true);
  };

  const cancelEditingIngredient = () => {
    setEditingIngredient(null);
    setShowIngredientsForm(false);
  };

  return {
    form,
    handleSubmit,
    menuItems,
    loadingMenuItems,
    // Ingredientes
    ingredients,
    inventoryItems,
    loadingInventory,
    showIngredientsForm,
    editingIngredient,
    setShowIngredientsForm,
    addIngredient,
    updateIngredient,
    removeIngredient,
    startEditingIngredient,
    cancelEditingIngredient,
  };
};
