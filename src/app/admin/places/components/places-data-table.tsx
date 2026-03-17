'use client';

import { useEffect } from 'react';
import { DataTable } from '@/components';
import { getColumns } from './place-columns';
import { IPlace } from '@/interfaces';

import { PlaceForm } from './place-form';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { usePlaceDataTable } from '../hooks/use-place-data-table';
import { useUIStore } from '@/store/ui/ui-store';

interface PropsDTable {
  page: number;
  take: number;
  onlyActive: boolean;
}

export function PlacesDataTable({ page, take, onlyActive }: PropsDTable) {
  const setBread = useUIStore((store) => store.setBread);

  useEffect(() => {
    setBread('Areas o Ambientes');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    places,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditPlace,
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
  } = usePlaceDataTable({ page, take, onlyActive });

  if (isError) {
    return <div>Error al cargar las áreas o ambientes: {error?.message}</div>;
  }

  const columns = getColumns(handleDelete, handleEditPlace, deleteMutation.isPending);

  return (
    <div>
      {/* Zona para formularios */}
      {showCreateForm && (
        <PlaceForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <PlaceForm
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
        description="¿Estás seguro de que deseas eliminar esta área o ambiente? Esta acción no se puede deshacer."
        confirmText="Eliminar"
        cancelText="Cancelar"
        variant="destructive"
      />

      {isLoading ? (
        <div className="text-center">Cargando áreas o ambientes...</div>
      ) : (
        <>
          <DataTable
            columns={columns}
            data={places as IPlace[]}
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
