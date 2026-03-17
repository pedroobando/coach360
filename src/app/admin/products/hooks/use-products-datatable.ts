'use client';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

import { getInventoryPage, insInventory, setInventory, delInventory } from '@/actions';
import { IInventory } from '@/interfaces';

interface PropsDTable {
  page: number;
  take: number;
}

export const useProductsDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IInventory | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todos las categorias
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['products', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getInventoryPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un lugar
  const createMutation = useMutation({
    mutationFn: insInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', `page:${page}&take:${take}`] });
      toast.success('Producto creado exitosamente');
    },
    onError: (error) => {
      toast.error(`${error.message}`);
    },
  });

  // Mutación para actualizar un lugar
  const updateMutation = useMutation({
    mutationFn: setInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', `page:${page}&take:${take}`] });
      toast.success('Producto actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(`${error.message}`);
    },
  });

  // Mutación para eliminar un lugar
  const deleteMutation = useMutation({
    mutationFn: delInventory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', `page:${page}&take:${take}`] });
      toast.success('Producto eliminado o removido exitosamente.!');
    },
    onError: (error) => {
      toast.error(`${error.message}`);
    },
  });

  const handleDelete = (id: string) => {
    setItemToDelete(id);
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
      setItemToDelete(null);
      setShowConfirmDialog(false);
    }
  };

  const handleCancelDelete = () => {
    setItemToDelete(null);
    setShowConfirmDialog(false);
  };

  const handleEdit = (product: IInventory) => {
    // Esta función se pasará al DataTable para manejar la edición
    setEditing(product);
    setShowEditForm(true);
    setShowCreateForm(false); // Asegurarse de que el formulario de creación esté oculto
  };

  // Función para manejar la creación de un nuevo lugar
  const handleCreate = (product: IInventory) => {
    createMutation.mutate(product);
    setShowCreateForm(false);
  };

  // Función para manejar la actualización de un lugar
  const handleUpdate = (product: IInventory) => {
    updateMutation.mutate(product);
    setShowEditForm(false);
    setEditing(null);
  };

  // Función para manejar la cancelación de formularios
  const handleCancelForm = () => {
    setShowCreateForm(false);
    setShowEditForm(false);
    setEditing(null);
  };

  return {
    products,
    isLoading,
    isError,
    error,

    handleConfirmDelete,
    handleCancelDelete,
    handleCancelForm,
    handleCreate,

    handleDelete,
    handleEdit,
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
