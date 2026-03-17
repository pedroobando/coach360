'use client';

import { getColumns } from './menu-columns';

import { MenuDigitalForm } from './menu-form';
import { DataTable, Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

import { IMenuDigital } from '@/interfaces';
import { useMenuDataTable } from '../hooks/use-menu-datatable';
import { MenuImageForm } from './menu-image-form';

interface PropsDTable {
  page: number;
  take: number;
}

export function MenuDataTable({ page, take }: PropsDTable) {
  const {
    menuDigital,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditCategory,
    handleUpdate,
    handleCancelImages,
    handleImages,
    isError,
    isLoading,
    imagesMenu,
    showConfirmDialog,
    showCreateForm,
    showEditForm,
    showImagesMenu,

    totalPage,
    createMutation,
    deleteMutation,
    updateMutation,
    setShowCreateForm,
    setShowEditForm,
    setEditing,
  } = useMenuDataTable({ page, take });

  if (isError) {
    return <div>Error al cargar las categorias: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEditCategory, handleImages, deleteMutation.isPending);

  return (
    <div>
      {/* Zona para formularios */}
      {showCreateForm && (
        <MenuDigitalForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

       {showEditForm && editing && (
        <MenuDigitalForm
          onSubmit={handleUpdate}
          onCancel={handleCancelForm}
          initialData={editing}
          isEdit={true}
          isPending={updateMutation.isPending}
        />
      )}

      {showImagesMenu && imagesMenu && <MenuImageForm onClose={handleCancelImages} menuId={imagesMenu} maxImages={4} />}

      {/* Diálogo de confirmación de eliminación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Eliminar Categoria del Menu"
        description="¿Estás seguro de que deseas eliminar esta categoria del menu? Esta acción no se puede deshacer."
        confirmText="Eliminar Categoria"
        cancelText="Cancelar"
        variant="destructive"
      />

      {isLoading ? (
        <div>Cargando las categorias de inventario...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={menuDigital as IMenuDigital[]}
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
