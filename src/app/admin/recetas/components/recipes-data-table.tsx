'use client';

import { getColumns } from './recipe-columns';

import { RecipeForm } from './recipe-form';
import { DataTable, Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

import { IMenuDigital_Recipe } from '@/interfaces';
import { useRecipesDataTable } from '../hooks/use-recipes-datatable';

interface PropsDTable {
  page: number;
  take: number;
}

export function RecipesDataTable({ page, take }: PropsDTable) {
  const {
    recipes,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditRecipe,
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
  } = useRecipesDataTable({ page, take });

  if (isError) {
    return <div>Error al cargar las recetas: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEditRecipe, deleteMutation.isPending);

  return (
    <div>
      {/* Zona para formularios */}
      {showCreateForm && (
        <RecipeForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <RecipeForm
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
        title="Eliminar Receta"
        description="¿Estás seguro de que deseas eliminar esta receta? Esta acción no se puede deshacer."
        confirmText="Eliminar Receta"
        cancelText="Cancelar"
        variant="destructive"
      />

      {isLoading ? (
        <div>Cargando las recetas...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={recipes as IMenuDigital_Recipe[]}
            onNewPlace={() => {
              setShowCreateForm(true);
              setShowEditForm(false);
              setEditing(null);
            }}
            newButtonAllow={false}
            newTitle="Crear Receta"
            isPending={{ delete: deleteMutation.isPending }}
          />
          <Pagination totalPages={totalPage} />
        </>
      )}
    </div>
  );
}
