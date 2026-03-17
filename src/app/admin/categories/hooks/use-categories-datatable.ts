'use client';

import { delInventoryCategory, getInventoryCategoryPage, insInventoryCategory, setInventoryCategory } from '@/actions';
import { IInventoryCategory } from '@/interfaces';
// import { getColumns } from './category-columns';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

interface PropsDTable {
  page: number;
  take: number;
}

export const useCategoriesDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IInventoryCategory | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todos las categorias
  const {
    data: categories,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['categories', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getInventoryCategoryPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un cliente
  const createMutation = useMutation({
    mutationFn: insInventoryCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', `page:${page}&take:${take}`] });
      toast.success('Categoria creado exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear categoria: ${error.message}`);
    },
  });

  // Mutación para actualizar un cliente
  const updateMutation = useMutation({
    mutationFn: setInventoryCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', `page:${page}&take:${take}`] });
      toast.success('Categoria actualizada exitosamente');
      setShowEditForm(false);
    },
    onError: (error) => {
      toast.error(`Error al actualizar la categoria: ${error.message}`);
    },
  });

  // Mutación para eliminar un cliente
  const deleteMutation = useMutation({
    mutationFn: delInventoryCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories', `page:${page}&take:${take}`] });
      toast.success('Categoria eliminada exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al eliminar categoria: ${error.message}`);
    },
  });

  const handleDelete = (id: string) => {
    setItemToDelete(id);
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
    }
    setShowConfirmDialog(false);
    setItemToDelete(null);
  };

  const handleCreate = (category: IInventoryCategory) => {
    createMutation.mutate(category);
    setShowCreateForm(false);
  };

  const handleUpdate = (category: IInventoryCategory) => {
    const { ...customerData } = category;
    updateMutation.mutate(customerData);
  };

  const handleEditCategory = (category: IInventoryCategory) => {
    // Esta función se pasará al DataTable para manejar la edición
    setEditing(category);
    setShowEditForm(true);
    setShowCreateForm(false); // Asegurarse de que el formulario de creación esté oculto
  };

  const handleCancelDelete = () => {
    setItemToDelete(null);
    setShowConfirmDialog(false);
  };

  // Función para manejar la cancelación de formularios
  const handleCancelForm = () => {
    setShowCreateForm(false);
    setShowEditForm(false);
    setEditing(null);
  };

  return {
    categories,
    isLoading,
    isError,
    error,

    handleConfirmDelete,
    handleCancelDelete,
    handleCancelForm,
    handleCreate,
    handleDelete,
    handleEditCategory,
    handleUpdate,

    totalPage,
    showCreateForm,
    showEditForm,
    editing,
    showConfirmDialog,

    deleteMutation,
    createMutation,
    updateMutation,

    setShowConfirmDialog,
    setShowCreateForm,
    setShowEditForm,
    setEditing,
  };
};
