'use client';

import { Suspense } from 'react';
import { DataTable } from '@/components';
import { getColumns } from './payment-method-columns';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { usePaymentMethods } from '../hooks/use-payment-methods';
import { PaymentMethodForm } from './payment-method-form';

interface PropsDTable {
  page: number;
  take: number;
}

export const PaymentMethodDataTable = ({ page, take }: PropsDTable) => {
  const {
    paymentMethods,
    totalPage,
    isLoading,
    isError,
    error,
    showCreateForm,
    showEditForm,
    editingPaymentMethod,
    showConfirmDialog,
    createMutation,
    updateMutation,
    deleteMutation,
    handleDelete,
    handleConfirmDelete,
    handleCreatePaymentMethod,
    handleUpdatePaymentMethod,
    handleEditPaymentMethod,
    handleNewPaymentMethod,
    handleCancelCreate,
    handleCancelEdit,
    handleCloseConfirmDialog,
  } = usePaymentMethods({ page, take });

  // Props memoizadas para evitar re-renders
  const columns = getColumns(handleDelete, handleEditPaymentMethod, deleteMutation.isPending);

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div>
      {showCreateForm && (
        <Suspense fallback={<div>Cargando formulario...</div>}>
          <PaymentMethodForm
            onSubmit={handleCreatePaymentMethod}
            onCancel={handleCancelCreate}
            isEdit={false}
            isPending={createMutation.isPending}
          />
        </Suspense>
      )}

      {showEditForm && editingPaymentMethod && (
        <Suspense fallback={<div>Cargando formulario...</div>}>
          <PaymentMethodForm
            onSubmit={handleUpdatePaymentMethod}
            onCancel={handleCancelEdit}
            initialData={editingPaymentMethod}
            isEdit={true}
            isPending={updateMutation.isPending}
          />
        </Suspense>
      )}

      {isLoading ? (
        <div className="text-center">Cargando los metodos de pago...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={paymentMethods}
            onNewPlace={handleNewPaymentMethod}
            newTitle="Nuevo Metodo"
            isPending={{ delete: deleteMutation.isPending }}
          />
          <Pagination totalPages={totalPage} />
        </>
      )}

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={handleCloseConfirmDialog}
        onConfirm={handleConfirmDelete}
        title="Confirmar eliminación"
        description="¿Estás seguro de que deseas eliminar este método de pago? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </div>
  );
};
