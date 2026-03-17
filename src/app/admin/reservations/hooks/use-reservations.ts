'use client';

import { useState } from 'react';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { getReservationPageWithDateFilter } from '@/actions/reservation/get-reservation';
import { delReservation } from '@/actions/reservation/del-reservation';
import { toast } from 'sonner';

import { IReservation_DTOGet } from '@/interfaces';

interface UseReservationsProps {
  page: number;
  take: number;
  dateDesde?: Date;
  customerId?: string;
  reservationToDelete?: IReservation_DTOGet | null;
}

export function useReservations({ page, take, dateDesde, customerId, reservationToDelete }: UseReservationsProps) {
  const [totalPage, setTotalPage] = useState<number>(0);
  const queryClient = useQueryClient();

  // Query para obtener reservas filtradas
  const {
    data: reservations,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['reservations', `page:${page}&take:${take}&dateDesde:${dateDesde?.toISOString()}&customerId:${customerId}`],
    queryFn: async () => {
      const { totPage, data } = await getReservationPageWithDateFilter({
        page,
        take,
        dateDesde,
        customerId
      });
      setTotalPage(totPage);
      return data;
    },
    refetchOnWindowFocus: false, // No refetch automático, solo manual con botón buscar
  });

  // Mutation para eliminar
  const deleteMutation = useMutation({
    mutationFn: delReservation,
    onSuccess: () => {
      // Invalidar todas las consultas relacionadas con reservas
      queryClient.invalidateQueries({ queryKey: ['reservations'] });
      // También invalidar consultas específicas de página
      queryClient.invalidateQueries({ queryKey: ['reservations', `page:${page}&take:${take}`] });
      toast.success('Reserva cancelada exitosamente');
    },
    onError: (error: Error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  const handleDeleteReservation = () => {
    if (reservationToDelete) {
      deleteMutation.mutate(reservationToDelete.id);
    }
  };

  const handleSearch = () => {
    refetch();
  };

  return {
    reservations,
    isLoading,
    isError,
    error,
    totalPage,
    handleDeleteReservation,
    handleSearch,
    isDeleting: deleteMutation.isPending,
  };
}