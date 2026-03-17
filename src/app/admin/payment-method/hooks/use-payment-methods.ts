'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { IPaymentMethod } from '@/interfaces';
import { getPaymentMethodPage } from '@/actions/payment-method/get-payment-method';
import { insPaymentMethod } from '@/actions/payment-method/ins-payment-method';
import { setPaymentMethod } from '@/actions/payment-method/set-payment-method';
import { delPaymentMethod } from '@/actions/payment-method/del-payment-method';

interface UsePaymentMethodsProps {
  page: number;
  take: number;
}

export function usePaymentMethods({ page, take }: UsePaymentMethodsProps) {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] = useState<IPaymentMethod | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query key memoizada para mejor cache
  const queryKey = useMemo(() => ['payment-methods', { page, take }], [page, take]);

  // Query para obtener todos los métodos de pago
  const {
    data: rawPaymentMethods,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey,
    queryFn: async () => {
      const { totPage, data } = await getPaymentMethodPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Memoización de los datos transformados
  const paymentMethods = useMemo(
    () =>
      rawPaymentMethods?.map((item) => ({
        ...item,
        formattedDate: new Date(item.createdAt).toLocaleDateString(),
      })) ?? [],
    [rawPaymentMethods],
  );

  // Prefetching inteligente para mejor UX
  useEffect(() => {
    if (page > 1) {
      queryClient.prefetchQuery({
        queryKey: ['payment-methods', { page: page - 1, take }],
        queryFn: () => getPaymentMethodPage({ page: page - 1, take }),
        staleTime: 1000 * 60 * 5,
      });
    }

    // Prefetch siguiente página
    queryClient.prefetchQuery({
      queryKey: ['payment-methods', { page: page + 1, take }],
      queryFn: () => getPaymentMethodPage({ page: page + 1, take }),
      staleTime: 1000 * 60 * 5,
    });
  }, [page, take, queryClient]);

  // Mutación para crear un método de pago
  const createMutation = useMutation({
    mutationFn: insPaymentMethod,
    onSuccess: (data, variables) => {
      // Invalidación más específica para mejor performance
      queryClient.invalidateQueries({
        queryKey: ['payment-methods'],
        predicate: (query) => {
          const queryParams = query.queryKey[1] as { page?: number };
          return queryParams?.page === page;
        },
      });
      toast.success(`Método de pago "${variables.name}" creado exitosamente`);
      setShowCreateForm(false);
    },
    onError: (error: Error) => {
      toast.error(`Error al crear método de pago: ${error.message}`);
    },
  });

  // Mutación para actualizar un método de pago
  const updateMutation = useMutation({
    mutationFn: setPaymentMethod,
    onSuccess: (data, variables) => {
      // Invalidación más específica
      queryClient.invalidateQueries({
        queryKey: ['payment-methods'],
        predicate: (query) => {
          const queryParams = query.queryKey[1] as { page?: number };
          return queryParams?.page === page;
        },
      });
      const paymentMethodName = editingPaymentMethod?.name || variables.name || 'Método de pago';
      toast.success(`Método de pago "${paymentMethodName}" actualizado exitosamente`);
      setShowEditForm(false);
    },
    onError: (error: Error) => {
      toast.error(`Error al actualizar método de pago: ${error.message}`);
    },
  });

  // Mutación para eliminar un método de pago
  const deleteMutation = useMutation({
    mutationFn: delPaymentMethod,
    onSuccess: (data, variables) => {
      // Invalidación más específica
      queryClient.invalidateQueries({
        queryKey: ['payment-methods'],
        predicate: (query) => {
          const queryParams = query.queryKey[1] as { page?: number };
          return queryParams?.page === page;
        },
      });
      // Buscar el nombre del método de pago que se eliminó
      const deletedPaymentMethod = paymentMethods.find((pm) => pm.id === variables);
      const paymentMethodName = deletedPaymentMethod?.name || 'Método de pago';
      toast.success(`Método de pago "${paymentMethodName}" eliminado exitosamente`);
    },
    onError: (error: Error) => {
      toast.error(`Error al eliminar método de pago: ${error.message}`);
    },
  });

  // Callbacks memoizados para evitar re-renders innecesarios
  const handleDelete = useCallback((id: string) => {
    setItemToDelete(id);
    setShowConfirmDialog(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
    }
    setShowConfirmDialog(false);
    setItemToDelete(null);
  }, [itemToDelete, deleteMutation]);

  const handleCreatePaymentMethod = useCallback(
    (paymentMethod: IPaymentMethod) => {
      const { name, context, bank, isActive, ...paymentMethodData } = paymentMethod;
      createMutation.mutate({
        id: '',
        name: name || '',
        context: context || null,
        bank: bank || null,
        isActive: isActive ?? true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    },
    [createMutation],
  );

  const handleUpdatePaymentMethod = useCallback(
    (paymentMethod: IPaymentMethod) => {
      const { ...paymentMethodData } = paymentMethod;
      updateMutation.mutate(paymentMethodData);
    },
    [updateMutation],
  );

  const handleEditPaymentMethod = useCallback((paymentMethod: IPaymentMethod) => {
    setEditingPaymentMethod(paymentMethod);
    setShowEditForm(true);
  }, []);

  const handleNewPaymentMethod = useCallback(() => {
    setEditingPaymentMethod(null);
    setShowCreateForm(true);

    console.log('handlenewPayment');
  }, []);

  const handleCancelCreate = useCallback(() => setShowCreateForm(false), []);
  const handleCancelEdit = useCallback(() => setShowEditForm(false), []);
  const handleCloseConfirmDialog = useCallback(() => {
    setShowConfirmDialog(false);
    setItemToDelete(null);
  }, []);

  return {
    // Data
    paymentMethods: paymentMethods || [],
    totalPage,
    isLoading,
    isError,
    error,

    // UI State
    showCreateForm,
    showEditForm,
    editingPaymentMethod,
    showConfirmDialog,

    // Mutations
    createMutation,
    updateMutation,
    deleteMutation,

    // Handlers
    handleDelete,
    handleConfirmDelete,
    handleCreatePaymentMethod,
    handleUpdatePaymentMethod,
    handleEditPaymentMethod,
    handleNewPaymentMethod,
    handleCancelCreate,
    handleCancelEdit,
    handleCloseConfirmDialog,
  };
}
