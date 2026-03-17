'use client';

import { DataTable } from './data-table';
import { getColumns } from './products-columns';

import { ProductForm } from './products-form';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

import { IInventory_DTOGet } from '@/interfaces';
import { useProductsDataTable } from '../hooks/use-products-datatable';

interface PropsDTable {
  page: number;
  take: number;
}

export function ProductsDataTable({ page, take }: PropsDTable) {
  const {
    products,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEdit,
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
  } = useProductsDataTable({ page, take });

  if (isError) {
    return <div>Error al cargar los productos: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEdit, deleteMutation.isPending);

  return (
    <div>
      {/* Zona para formularios */}
      {showCreateForm && (
        <ProductForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <ProductForm
          onSubmit={handleUpdate}
          onCancel={handleCancelForm}
          initialData={editing}
          isEdit={true}
          isPending={updateMutation.isPending}
        />
      )}

      {/* Diálogo de confirmación de eliminación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Eliminar área o ambiente"
        description="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
        variant="destructive"
      />

      {isLoading ? (
        <div>Cargando las categorias de inventario...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={products as IInventory_DTOGet[]}
            onNewPlace={() => {
              setShowCreateForm(true);
              setShowEditForm(false); // Asegurarse de que el formulario de edición esté oculto
              setEditing(null);
            }}
            isPending={{ delete: deleteMutation.isPending }}
          />
          <Pagination totalPages={totalPage} />
        </>
      )}
    </div>
  );
}
