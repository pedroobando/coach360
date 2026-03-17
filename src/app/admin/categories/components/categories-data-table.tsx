'use client';

import { DataTable } from '@/components';
import { getColumns } from './category-columns';

import { CategoryForm } from './category-form';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

import { IInventoryCategory } from '@/interfaces';
import { useCategoriesDataTable } from '../hooks/use-categories-datatable';

interface PropsDTable {
  page: number;
  take: number;
}

export function CategoriesDataTable({ page, take }: PropsDTable) {
  const {
    categories,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditCategory,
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
  } = useCategoriesDataTable({ page, take });

  if (isError) {
    return <div>Error al cargar las categorias: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEditCategory, deleteMutation.isPending);

  return (
    <div>
      {/* Zona para formularios */}
      {showCreateForm && (
        <CategoryForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <CategoryForm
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
        title="Eliminar Categoria de productos"
        description="¿Estás seguro de que deseas eliminar categoria de productos? Esta acción no se puede deshacer."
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
            data={categories as IInventoryCategory[]}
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
