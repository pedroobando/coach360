'use client';

import { toast } from 'sonner';

import { insCustomer, getCustomerPage, setCustomer, delCustomer } from '@/actions';
import { ICustomer } from '@/interfaces';
import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useUIStore } from '@/store';

interface PropsDTable {
  page: number;
  take: number;
}

export const useCustomersDataTable = ({ page, take }: PropsDTable) => {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<ICustomer | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const setBread = useUIStore((store) => store.setBread);

  useEffect(() => {
    setBread('Clientes');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Query para obtener todos los clientes
  const {
    data: customers,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['customers', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getCustomerPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un cliente
  const createMutation = useMutation({
    mutationFn: insCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers', `page:${page}&take:${take}`] });
      toast.success('Cliente creado exitosamente');
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast.error(`Error al crear cliente: ${error.message}`);
    },
  });

  // Mutación para actualizar un cliente
  const updateMutation = useMutation({
    mutationFn: setCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers', `page:${page}&take:${take}`] });
      toast.success('Cliente actualizado exitosamente');
      setShowEditForm(false);
    },
    onError: (error) => {
      toast.error(`Error al actualizar cliente: ${error.message}`);
    },
  });

  // Mutación para eliminar un cliente
  const deleteMutation = useMutation({
    mutationFn: delCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers', `page:${page}&take:${take}`] });
      toast.success('Cliente eliminado exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al eliminar cliente: ${error.message}`);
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

  const handleCreate = (customer: ICustomer) => {
    createMutation.mutate({ ...customer });
  };

  const handleUpdate = (customer: ICustomer) => {
    const { ...customerData } = customer;
    updateMutation.mutate(customerData);
  };

  const handleEditCustomer = (customer: ICustomer) => {
    setEditing(customer);
    setShowEditForm(true);
  };

  const handleNewCustomer = () => {
    setEditing(null);
    setShowCreateForm(true);
  };

  // const handleCancelDelete = () => {
  //   setItemToDelete(null);
  //   setShowConfirmDialog(false);
  // };

  // Función para manejar la cancelación de formularios
  // const handleCancelForm = () => {
  //   setShowCreateForm(false);
  //   setShowEditForm(false);
  //   setEditing(null);
  // };

  return {
    customers,
    isError,
    error,
    isLoading,

    handleNewCustomer,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditCustomer,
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
  };
};

// handleCancelDelete,
//     handleCancelForm,
//     isLoading,
//     setEditing,
