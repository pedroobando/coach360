'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, RefreshCw } from 'lucide-react';
import { useReservationDialog } from '../hooks/use-reservation-dialog';

interface ReservationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectionData: {
    tableIds: string[];
    tableNumbers: string[];
    date: string;
    startTime: string;
    endTime: string;
    durationInHours: number;
  };
  onReservationSuccess?: () => void;
}

export function ReservationDialog({ open, onOpenChange, selectionData, onReservationSuccess }: ReservationDialogProps) {
  const {
    customers,
    loadingCustomers,
    isSubmitting,
    form,
    handleNewCustomer,
    handleRefreshCustomers,
    handleSubmit,
    handleCancel,
  } = useReservationDialog(open, selectionData, onOpenChange, onReservationSuccess);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reservar Mesas Seleccionadas</DialogTitle>
          <DialogDescription>
            Complete los datos para confirmar la reserva de las mesas seleccionadas.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-3 space-y-2">
            <h4 className="font-medium text-sm">Resumen de la Reserva</h4>
            <div className="text-xs space-y-1">
              <div>
                <span className="font-medium">Mesas:</span> {selectionData.tableNumbers.join(', ')}
              </div>
              <div>
                <span className="font-medium">Fecha:</span> {selectionData.date}
              </div>
              <div>
                <span className="font-medium">Horario:</span> {selectionData.startTime} - {selectionData.endTime}
              </div>
              <div>
                <span className="font-medium">Duración:</span> {selectionData.durationInHours} hora
                {selectionData.durationInHours > 1 ? 's' : ''}
              </div>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="customerId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cliente</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="flex-1">
                            <SelectValue placeholder="Seleccione un cliente" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {loadingCustomers ? (
                            <SelectItem value="loading" disabled>
                              Cargando clientes...
                            </SelectItem>
                          ) : (
                            customers.map((customer) => (
                              <SelectItem key={customer.id} value={customer.id}>
                                {customer.name} ({customer.dni})
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={handleNewCustomer}
                        className="shrink-0"
                        title="Crear nuevo cliente"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={handleRefreshCustomers}
                        disabled={loadingCustomers}
                        className="shrink-0"
                        title="Actualizar lista de clientes"
                      >
                        <RefreshCw className={`h-4 w-4 ${loadingCustomers ? 'animate-spin' : ''}`} />
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="numberOfPeople"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número de Personas</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value) || 1)} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="specialRequests"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Solicitudes Especiales</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Solicitudes especiales para la reserva" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" onClick={form.handleSubmit(handleSubmit)} disabled={isSubmitting}>
            {isSubmitting ? 'Reservando...' : 'Reservar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
