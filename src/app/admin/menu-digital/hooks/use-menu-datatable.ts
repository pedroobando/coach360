'use client';

import { IMenuDigital } from '@/interfaces';
import { delMenuDigital, getMenuDigitalPage, insMenuDigital, setMenuDigital } from '@/actions';

import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { ClockFading } from 'lucide-react';

interface PropsDTable {
  page: number;
  take: number;
}

export const useMenuDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IMenuDigital | null>(null);
  const [imagesMenu, setImagesMenu] = useState<string | null>(null);
  const [showImagesMenu, setShowImagesMenu] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todos las categorias
  const {
    data: menuDigital,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['menudigital', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getMenuDigitalPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un cliente
  const createMutation = useMutation({
    mutationFn: insMenuDigital,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menudigital', `page:${page}&take:${take}`] });
      toast.success('Elemento del menu creado exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear elemento en el menu: ${error.message}`);
    },
  });

  // Mutación para actualizar un cliente
  const updateMutation = useMutation({
    mutationFn: setMenuDigital,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menudigital', `page:${page}&take:${take}`] });
      toast.success('Elemento del menu actualizado exitosamente');
      setShowEditForm(false);
    },
    onError: (error) => {
      toast.error(`Error al actualizar elemento en el menu: ${error.message}`);
    },
  });

  // Mutación para eliminar un cliente
  const deleteMutation = useMutation({
    mutationFn: delMenuDigital,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['menudigital', `page:${page}&take:${take}`] });
      toast.success('Elemento del menu eliminado exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al eliminar elemento en el menu: ${error.message}`);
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

  const handleCreate = async (menuDigital: IMenuDigital) => {
    // Los badges ya están incluidos en menuDigital como string[]
    createMutation.mutate(menuDigital);
    setShowCreateForm(false);
  };

  const handleUpdate = async (menuDigital: IMenuDigital) => {
    // Los badges ya están incluidos en menuDigital como string[]
    const { ...menuData } = menuDigital;
    updateMutation.mutate(menuData);
  };

  const handleEditCategory = (menuDigital: IMenuDigital) => {
    // Esta función se pasará al DataTable para manejar la edición
    setEditing(menuDigital);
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
    setShowImagesMenu(false);
    setEditing(null);
  };

  // Funciones para manejar imágenes
  const handleImages = (menuId: string) => {
    setImagesMenu(menuId);
    setShowImagesMenu(true);
  };

  const handleCancelImages = () => {
    setImagesMenu(null);
    setShowImagesMenu(false);
  };

  return {
    menuDigital,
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

    handleImages,
    handleCancelImages,

    totalPage,
    showCreateForm,
    showEditForm,
    editing,
    showConfirmDialog,
    showImagesMenu,
    imagesMenu,

    deleteMutation,
    createMutation,
    updateMutation,

    setShowConfirmDialog,
    setShowCreateForm,
    setShowEditForm,
    setEditing,
    setImagesMenu,
  };
};
