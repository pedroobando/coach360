'use client';

import { DataTable } from '@/components';
import { getColumns } from './customer-columns';

import { CustomerForm } from './customer-form';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

import { useCustomersDataTable } from '../hooks/use-customer-datatable';

interface PropsDTable {
  page: number;
  take: number;
}

export function CustomersDataTable({ page, take }: PropsDTable) {
  const {
    isError,
    error,
    isLoading,
    createMutation,
    deleteMutation,
    updateMutation,
    customers,
    showConfirmDialog,
    showCreateForm,
    showEditForm,
    handleCreate,
    handleEditCustomer,
    handleUpdate,
    setShowCreateForm,
    editing,
    handleDelete,
    setShowEditForm,
    totalPage,
    setShowConfirmDialog,
    handleConfirmDelete,
    handleNewCustomer,
  } = useCustomersDataTable({ page, take });

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEditCustomer, deleteMutation.isPending);

  return (
    <div>
      {showCreateForm && (
        <CustomerForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateForm(false)}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <CustomerForm
          onSubmit={handleUpdate}
          onCancel={() => setShowEditForm(false)}
          initialData={editing}
          isEdit={true}
          isPending={updateMutation.isPending}
        />
      )}

      {/* <DataTable
        columns={columns}
        data={customers || []}
        onNewCustomer={handleNewCustomer}
        isPending={{ delete: deleteMutation.isPending }}
      />

      <Pagination totalPages={totalPage} /> */}

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Confirmar eliminación"
        description="¿Estás seguro de que deseas eliminar este cliente? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
      />

      {isLoading ? (
        <div>Cargando las categorias de inventario...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={customers || []}
            onNewPlace={() => {
              setShowCreateForm(true);
              setShowEditForm(false); // Asegurarse de que el formulario de edición esté oculto
              // setEditing(null);
              handleNewCustomer();
            }}
            isPending={{ delete: deleteMutation.isPending }}
          />
          <Pagination totalPages={totalPage} />
        </>
      )}
    </div>
  );
}
