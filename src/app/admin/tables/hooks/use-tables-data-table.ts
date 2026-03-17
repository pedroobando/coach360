'use client';

import { ITable, ITable_Place } from '@/interfaces';
import { getTablePage } from '@/actions/table/get-table';
import { insTable } from '@/actions/table/ins-table';
import { setTable } from '@/actions/table/set-table';
import { delTable } from '@/actions/table/del-table';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

interface PropsDTable {
  page: number;
  take: number;
  onlyActive: boolean;
}

export const useTableDataTable = ({ page, take, onlyActive }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<ITable_Place | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todas las mesas
  const {
    data: tables,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['tables', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getTablePage({ onlyActive, page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear una mesa
  const createMutation = useMutation({
    mutationFn: insTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables', `page:${page}&take:${take}`] });
      toast.success('Mesa creada exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear mesa: ${error.message}`);
    },
  });

  // Mutación para actualizar una mesa
  const updateMutation = useMutation({
    mutationFn: setTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables', `page:${page}&take:${take}`] });
      toast.success('Mesa actualizada exitosamente');
      setShowEditForm(false);
    },
    onError: (error) => {
      toast.error(`Error al actualizar mesa: ${error.message}`);
    },
  });

  // Mutación para eliminar una mesa
  const deleteMutation = useMutation({
    mutationFn: delTable,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tables', `page:${page}&take:${take}`] });
      toast.success('Mesa eliminada exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al eliminar mesa: ${error.message}`);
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

  const handleCreate = (table: ITable) => {
    createMutation.mutate(table);
  };

  const handleUpdate = (table: ITable) => {
    updateMutation.mutate(table);
  };

  const handleEditTable = (table: ITable_Place) => {
    setEditing(table);
    setShowEditForm(true);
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
    tables,
    isLoading,
    isError,
    error,

    handleConfirmDelete,
    handleCancelDelete,
    handleCancelForm,
    handleCreate,
    handleDelete,
    handleEditTable,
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
