'use client';

import { IReservation_DTOGet } from '@/interfaces';
import { useReservationDetails } from '../hooks/use-reservation-details';
import { useReservationPayments } from '../hooks/use-reservation-payments';
import { Badge } from '@/components/ui/badge';
import { currencyFormat } from '@/utils';

interface ReservationDetailsRowProps {
  reservation: IReservation_DTOGet & { phone?: string; dni?: string };
}

export function ReservationDetailsRow({ reservation }: ReservationDetailsRowProps) {
  const { tables, isLoading, isError } = useReservationDetails(reservation.id);
  const { payments, isLoading: isLoadingPayment, isError: isErrorPayment } = useReservationPayments(reservation.id);

  return (
    <div className="p-4 bg-muted/50">
      <h4 className="font-semibold mb-4">Detalles de la Reserva</h4>

      <div className="flex flex-col gap-4">
        {/* Primera fila: Información del Cliente */}
        <section className="flex flex-wrap gap-4 p-3 bg-background/50 rounded-md border">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium">DNI</span>
            <span className="text-sm font-medium">{reservation.dni || 'N/A'}</span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium">Teléfono</span>
            <span className="text-sm font-medium">{reservation.phone || 'N/A'}</span>
          </div>

          <div className="flex flex-col min-w-[200px]">
            <span className="text-xs text-muted-foreground font-medium">Requerimientos Especiales</span>
            <span className="text-sm font-medium">{reservation.specialRequests || 'N/A'}</span>
          </div>
        </section>

        {/* Segunda fila: Mesas Reservadas */}
        <section className="p-3 bg-background/50 rounded-md border">
          <h5 className="font-medium text-sm text-muted-foreground mb-3">Mesas Reservadas</h5>

          {isLoading && <div className="text-sm text-muted-foreground">Cargando mesas...</div>}

          {isError && <div className="text-sm text-destructive">Error al cargar mesas</div>}

          {!isLoading && !isError && tables.length === 0 && (
            <div className="text-sm text-muted-foreground">No hay mesas asignadas</div>
          )}

          {!isLoading && !isError && tables.length > 0 && (
            <div className="flex flex-row flex-wrap gap-3">
              {tables.map((table) => (
                <div key={table.id} className="border rounded-md p-3 bg-background min-w-[160px] flex-1 max-w-[200px]">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-sm">{table.number}</div>
                      <div className="text-xs text-muted-foreground">{table.placeName}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{table.capacity}p</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Terecera fila: Abonos */}
        <section className="p-3 bg-background/50 rounded-md border">
          <h5 className="font-medium text-sm text-muted-foreground mb-3">Abonos realizados</h5>

          {isLoadingPayment && <div className="text-sm text-muted-foreground">Cargando abonos de dinero...</div>}

          {isErrorPayment && <div className="text-sm text-destructive">Error al cargar abonos</div>}

          {!isLoadingPayment && !isErrorPayment && payments.length === 0 && (
            <div className="text-sm text-muted-foreground">No hay abonos para esta reservación</div>
          )}

          {!isLoadingPayment && !isErrorPayment && payments.length > 0 && (
            <div className="flex flex-row flex-wrap gap-3">
              {payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex justify-between border rounded-md p-3 bg-background min-w-40 w-full  gap-4 "
                >
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Fecha</span>
                    <span className="text-sm font-medium">{payment.paymentDate.toDateString() || 'N/A'}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Pago</span>
                    <span className="text-sm font-medium">{payment.paymentMethodName || 'N/A'}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Banco</span>
                    <span className="text-sm font-medium">{payment.paymentMethodBank || 'N/A'}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Monto</span>
                    <span className="text-sm font-medium">{currencyFormat(payment.amount) || '0.oo'}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Referencia</span>
                    <span className="text-sm font-medium">{payment.referenceNumber || 'N/A'}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-medium">Abono confirmado</span>
                    <span className="text-sm font-medium">
                      {payment.confirmed ? (
                        <Badge className="bg-green-700 text-white">Confirmado</Badge>
                      ) : (
                        <Badge variant={'outline'}>Sin confirmar</Badge>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
