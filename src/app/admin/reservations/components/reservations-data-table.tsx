'use client';

import { DataTable } from './data-table';
import { getColumns } from './reservation-columns';
import { useReservations } from '../hooks/use-reservations';
import { useState } from 'react';
import { Pagination } from '@/components';
import { DeleteReservationDialog } from './delete-reservation-dialog';
import { PaymentModal } from '@/components';
import { IReservation_DTOGet } from '@/interfaces';

interface PropsDTable {
  page: number;
  take: number;
  userId: string;
}

export function ReservationsDataTable({ page, take, userId }: PropsDTable) {
  const [dateDesde, setDateDesde] = useState<Date | undefined>(new Date());
  const [customerId, setCustomerId] = useState<string>('');
  const [reservationToDelete, setReservationToDelete] = useState<IReservation_DTOGet | null>(null);
  const [reservationForPayment, setReservationForPayment] = useState<IReservation_DTOGet | null>(null);

  const { reservations, isLoading, isError, error, totalPage, handleDeleteReservation, handleSearch, isDeleting } =
    useReservations({ page, take, dateDesde, customerId, reservationToDelete });

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div>
      <DataTable
        columns={getColumns(
          (reservation: IReservation_DTOGet) => {
            setReservationToDelete(reservation);
          },
          (reservation: IReservation_DTOGet) => {
            setReservationForPayment(reservation);
          },
        )}
        data={reservations || []}
        isLoading={isLoading}
        onSearch={handleSearch}
        dateDesde={dateDesde}
        customerId={customerId}
        onDateChange={setDateDesde}
        onCustomerIdChange={setCustomerId}
      />

      {totalPage > 1 && <Pagination totalPages={totalPage} />}

      <DeleteReservationDialog
        reservation={reservationToDelete}
        isOpen={!!reservationToDelete}
        onClose={() => setReservationToDelete(null)}
        onConfirm={handleDeleteReservation}
        isDeleting={isDeleting}
      />

      <PaymentModal
        isOpen={!!reservationForPayment}
        userId={userId}
        onClose={() => setReservationForPayment(null)}
        title="Registrar Pago - Reserva"
        entityId={reservationForPayment?.id}
        entityType="Reserva"
        onCustomSubmit={async (paymentData) => {
          // Importar aquí para evitar dependencias circulares
          const { insPayment } = await import('@/actions/payment/ins-payment');
          const { insReservationPayment } = await import('@/actions/reservation/ins-reservation-payment');

          const newPayment = await insPayment({
            id: '', // Se generará en la base de datos
            userId: userId, // TODO: Obtener del contexto de autenticación
            ...paymentData,
            confirmed: true,
            confirmedAt: new Date(),
            paymentStatus: 'confirmed' as const,
            createdAt: new Date(),
            updatedAt: new Date(),
          });

          if (reservationForPayment) {
            await insReservationPayment({
              paymentId: newPayment.id,
              reservationId: reservationForPayment.id,
            });
          }
        }}
        onPaymentSuccess={() => {
          // TODO: Refrescar la lista de reservas o actualizar el estado
          window.location.reload(); // Temporal hasta implementar refresh
        }}
      />
    </div>
  );
}
