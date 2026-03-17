'use client';

import { DataTable } from './data-table';
import { getColumns } from './reservation-columns';
import { getReservationPage } from '@/actions/reservation/get-reservation';
import { delReservation } from '@/actions/reservation/del-reservation';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';
import { Pagination } from '@/components';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';

interface PropsDTable {
  page: number;
  take: number;
}

export function ReservationsDataTable({ page, take }: PropsDTable) {
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todas las reservas
  const {
    data: reservations,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['reservations', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getReservationPage({ page, take });
      setTotalPage(totPage);
      return data;
    },
    refetchOnWindowFocus: true, // Refetch when window gains focus to show new reservations
    refetchInterval: 20 * 60 * 1000, // Refetch every 20 minutes to sync external changes
  });

  // Mutation para eliminar
  const deleteMutation = useMutation({
    mutationFn: delReservation,
    onSuccess: () => {
      // Invalidar todas las consultas relacionadas con reservas
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      // También invalidar consultas específicas de página
      queryClient.invalidateQueries({ queryKey: ['reservations', `page:${page}&take:${take}`] });
      setItemToDelete(null);
      setShowConfirmDialog(false);
      toast.success('Reserva eliminada exitosamente');
    },
    onError: (error: Error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const handleDeleteReservation = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
    }
  };

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div>
      <DataTable
        columns={getColumns((id: string) => {
          setItemToDelete(id);
          setShowConfirmDialog(true);
        })}
        data={reservations || []}
        isLoading={isLoading}
        onRefresh={refetch}
      />

      {totalPage > 1 && <Pagination totalPages={totalPage} />}

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={handleDeleteReservation}
        title="Confirmar eliminación"
        description="¿Estás seguro de que deseas eliminar esta reserva? Esta acción no se puede deshacer."
      />
    </div>
  );
}
