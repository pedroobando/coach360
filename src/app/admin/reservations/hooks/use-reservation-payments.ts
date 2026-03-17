'use client';

import { useQuery } from '@tanstack/react-query';
import { getReservationPayments } from '@/actions';

export function useReservationPayments(reservationId: string) {
  const {
    data: reservatonPayments,
    isLoading,
    error,
    isError,
  } = useQuery({
    queryKey: ['reservation-payments', reservationId],
    queryFn: () => getReservationPayments(reservationId),
    enabled: !!reservationId, // Solo ejecuta si hay reservationId
    staleTime: 5 * 60 * 1000, // Cache por 5 minutos
  });

  return {
    payments: reservatonPayments || [],
    isLoading,
    isError,
    error,
  };
}
