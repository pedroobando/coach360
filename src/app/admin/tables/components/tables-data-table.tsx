'use client';

import { DataTable } from '@/components';
import { getColumns } from './table-columns';

import { TableForm } from './table-form';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { useTableDataTable } from '../hooks/use-tables-data-table';
import { useUIStore } from '@/store';
import { useEffect } from 'react';

interface PropsDTable {
  page: number;
  take: number;
  onlyActive: boolean;
}

export function TablesDataTable({ page, take, onlyActive }: PropsDTable) {
  const setBread = useUIStore((store) => store.setBread);

  useEffect(() => {
    setBread('Mesas');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const {
    tables,
    editing,
    error,
    handleCancelDelete,
    handleCancelForm,
    handleConfirmDelete,
    handleCreate,
    handleDelete,
    handleEditTable,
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
  } = useTableDataTable({ page, take, onlyActive });

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div>
      {showCreateForm && (
        <TableForm
          onSubmit={handleCreate}
          onCancel={handleCancelForm}
          isEdit={false}
          isPending={createMutation.isPending}
        />
      )}

      {showEditForm && editing && (
        <TableForm
          onSubmit={handleUpdate}
          onCancel={() => handleCancelForm}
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
        title="Eliminar Mesa"
        description="¿Estás seguro de que deseas eliminar esta mensa.? Esta acción no se puede deshacer."
        confirmText="Eliminar Mesa"
        cancelText="Cancelar"
        variant="destructive"
      />

      {isLoading ? (
        <div className="text-center">Cargando las categorias de inventario...</div>
      ) : (
        <>
          <DataTable
            columns={getColumns(handleDelete, handleEditTable, deleteMutation.isPending)}
            data={tables || []}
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
