'use client';

import { delMenuCategory, getMenuCategoryPage, insMenuCategory, setMenuCategory } from '@/actions';
import { IMenuCategory } from '@/interfaces';
import { useUIStore } from '@/store';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

interface PropsDTable {
  page: number;
  take: number;
}

export const useCategoriesDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IMenuCategory | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const setBread = useUIStore((store) => store.setBread);
  useEffect(() => {
    setBread('Categorias del Menu');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Query para obtener todos las categorias
  const {
    data: categories,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['menucategories', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getMenuCategoryPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un cliente
  const createMutation = useMutation({
    mutationFn: insMenuCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menucategories', `page:${page}&take:${take}`] });
      toast.success('Categoria creado exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear categoria: ${error.message}`);
    },
  });

  // Mutación para actualizar un cliente
  const updateMutation = useMutation({
    mutationFn: setMenuCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menucategories', `page:${page}&take:${take}`] });
      toast.success('Categoria actualizada exitosamente');
      setShowEditForm(false);
    },
    onError: (error) => {
      toast.error(`Error al actualizar la categoria: ${error.message}`);
    },
  });

  // Mutación para eliminar un cliente
  const deleteMutation = useMutation({
    mutationFn: delMenuCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menucategories', `page:${page}&take:${take}`] });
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

  const handleCreate = (category: IMenuCategory) => {
    createMutation.mutate(category);
    setShowCreateForm(false);
  };

  const handleUpdate = (category: IMenuCategory) => {
    const { ...customerData } = category;
    updateMutation.mutate(customerData);
  };

  const handleEditCategory = (category: IMenuCategory) => {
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
