'use client';

import { IMenuDigital_Recipe } from '@/interfaces';
import { delRecipe, insRecipe, setRecipe } from '@/actions';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { getMenuDigitalRecipePage } from '@/actions/menu-digital/get-menu-digital';

interface PropsDTable {
  page: number;
  take: number;
}

export const useRecipesDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(1);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IMenuDigital_Recipe | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todas las recetas
  const {
    data: recipes,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['recipes', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getMenuDigitalRecipePage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear una receta
  const createMutation = useMutation({
    mutationFn: insRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Receta creada exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear la receta: ${error.message}`);
    },
  });

  // Mutación para actualizar una receta
  const updateMutation = useMutation({
    mutationFn: setRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Receta actualizada exitosamente');
      setShowEditForm(false);
      setEditing(null);
    },
    onError: (error) => {
      toast.error(`Error al actualizar la receta: ${error.message}`);
    },
  });

  // Mutación para eliminar una receta
  const deleteMutation = useMutation({
    mutationFn: delRecipe,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] });
      toast.success('Receta eliminada exitosamente');
      setShowConfirmDialog(false);
      setItemToDelete(null);
    },
    onError: (error) => {
      toast.error(`Error al eliminar la receta: ${error.message}`);
    },
  });

  const handleCreate = (menuItem: IMenuDigital_Recipe) => {
    // Crear receta para este platillo
    const recipeData = {
      id: '',
      menuDigitalId: menuItem.id,
      preparationMode: menuItem.preparationMode || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    createMutation.mutate(recipeData);
  };

  const handleUpdate = (menuItem: IMenuDigital_Recipe) => {
    // Actualizar receta existente
    const recipeData = {
      id: menuItem.recipeId,
      menuDigitalId: menuItem.id,
      preparationMode: menuItem.preparationMode || '',
      createdAt: menuItem.createdAt,
      updatedAt: new Date(),
    };

    updateMutation.mutate(recipeData);
  };

  const handleDelete = (id: string) => {
    setItemToDelete(id);
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
    }
  };

  const handleCancelDelete = () => {
    setShowConfirmDialog(false);
    setItemToDelete(null);
  };

  const handleEditRecipe = (menuItem: IMenuDigital_Recipe) => {
    setEditing(menuItem);
    setShowEditForm(true);
    setShowCreateForm(false);
  };

  const handleCancelForm = () => {
    setShowCreateForm(false);
    setShowEditForm(false);
    setEditing(null);
  };

  return {
    recipes,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditRecipe,
    handleUpdate,
    isError,
    isLoading,
    showConfirmDialog,
    showCreateForm,
    showEditForm,
    totalPage,
    createMutation,
    deleteMutation,
    updateMutation,
    setShowCreateForm,
    setShowEditForm,
    setEditing,
  };
};
