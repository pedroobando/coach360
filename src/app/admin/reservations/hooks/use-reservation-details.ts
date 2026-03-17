'use client';

import { useQuery } from '@tanstack/react-query';
import { getTablesByReservationId } from '@/actions/reservation/get-tables-by-ids';

export function useReservationDetails(reservationId: string) {
  const {
    data: tables,
    isLoading,
    error,
    isError,
  } = useQuery({
    queryKey: ['reservation-tables', reservationId],
    queryFn: () => getTablesByReservationId(reservationId),
    enabled: !!reservationId, // Solo ejecuta si hay reservationId
    staleTime: 5 * 60 * 1000, // Cache por 5 minutos
  });

  return {
    tables: tables || [],
    isLoading,
    isError,
    error,
  };
}