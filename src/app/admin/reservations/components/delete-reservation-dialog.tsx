'use client';

import { IReservation_DTOGet } from '@/interfaces';
import { useReservationDetails } from '../hooks/use-reservation-details';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { CalendarIcon, UsersIcon, MapPinIcon } from 'lucide-react';
import dayjs from 'dayjs';
import { formatDuration } from '@/utils/time-format';

interface DeleteReservationDialogProps {
  reservation: IReservation_DTOGet | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
}

export function DeleteReservationDialog({
  reservation,
  isOpen,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteReservationDialogProps) {
  const { tables, isLoading: isLoadingTables, isError: isTablesError } = useReservationDetails(reservation?.id || '');

  if (!reservation) return null;

  const reservationDate = dayjs(reservation.reservationDateTime);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-destructive">Cancelar Reserva</span>
          </DialogTitle>
          <DialogDescription>
            ¿Estás seguro de que deseas cancelar esta reserva? Esta acción no se puede deshacer.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Información del Cliente */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground border-b pb-1">Información del Cliente</h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <UsersIcon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{reservation.customerName}</span>
              </div>
            </div>
          </div>

          {/* Detalles de la Reserva */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground border-b pb-1">Detalles de la Reserva</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-medium">
                    {reservationDate.format('DD/MM/YYYY')}
                    <span className="ml-2 text-muted-foreground">{reservationDate.format('h:mm A')}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <UsersIcon className="h-4 w-4 text-muted-foreground" />
                <div>
                  <div className="font-medium">
                    {reservation.numberOfPeople} personas
                    <span className="ml-2 text-muted-foreground">{formatDuration(reservation.estimatedDuration)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-sm text-muted-foreground mr-2">Estado:</span>
                <Badge
                  variant={
                    reservation.status === 'confirmed'
                      ? 'default'
                      : reservation.status === 'cancelled'
                      ? 'destructive'
                      : reservation.status === 'completed'
                      ? 'secondary'
                      : 'outline'
                  }
                >
                  {reservation.status}
                </Badge>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">Abono de: xxxx $</span>
              </div>
            </div>
          </div>

          {/* Mesas Reservadas */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground border-b pb-1">Mesas Reservadas</h4>

            {isLoadingTables && <div className="text-sm text-muted-foreground">Cargando mesas...</div>}

            {isTablesError && <div className="text-sm text-destructive">Error al cargar mesas</div>}

            {!isLoadingTables && !isTablesError && tables.length === 0 && (
              <div className="text-sm text-muted-foreground">No hay mesas asignadas</div>
            )}

            {!isLoadingTables && !isTablesError && tables.length > 0 && (
              <div className="space-y-2">
                {tables.map((table) => (
                  <div key={table.id} className="flex items-center justify-between p-2 bg-muted/50 rounded border">
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium text-sm">Mesa {table.number}</div>
                        <div className="text-xs text-muted-foreground">{table.placeName}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{table.capacity} personas</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isDeleting}>
            Cancelar
          </Button>
          <Button variant="destructive" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Cancelando...' : 'Cancelar Reserva'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
