'use client';

import { IReservation } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, Trash2 } from 'lucide-react';
import Link from 'next/link';

import { Control } from 'react-hook-form';
import { useState } from 'react';
import { toast } from 'sonner';

import { useReservationForm } from '../hooks/useReservationForm';
import { usePathname } from 'next/navigation';

interface ReservationFormProps {
  initialData?: IReservation | null;
}

interface CustomerSelectorProps {
  onSelectCustomer: (customerId: string) => void;
  customers: { id: string; name: string; dni: string }[];
  loadingCustomers: boolean;
  currentValue: string;
  callbackUrl: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>; // Control del formulario de react-hook-form
}

function CustomerSelector({
  onSelectCustomer,
  customers,
  loadingCustomers,
  currentValue,
  callbackUrl,
  control,
}: CustomerSelectorProps) {
  return (
    <div className="flex items-center space-x-2">
      <FormField
        control={control}
        name="customerId"
        render={({ field }) => (
          <FormItem className="flex-1">
            <Select
              onValueChange={(value) => {
                onSelectCustomer(value);
                field.onChange(value);
              }}
              value={field.value}
            >
              <FormControl>
                <SelectTrigger>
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
            <FormMessage />
          </FormItem>
        )}
      />
      <div className="self-end">
        <Button variant="outline" size="icon" asChild>
          <Link href={`/admin/customers?callback=${encodeURIComponent(callbackUrl)}`}>
            <Users className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

interface TableSelectorProps {
  field: {
    value: string[];
    onChange: (value: string[]) => void;
  };
  form: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    getValues: (name: string) => any;
  };
  loadingTables: boolean;
  availableTables: { id: string; number: string; capacity: number; placeName: string }[];
  searchAvailableTables: (
    date: string,
    time: string,
    people: number,
    duration: number,
  ) => Promise<{ id: string; number: string; capacity: number; placeName: string }[]>;
}

interface CurrentTableSelectorProps {
  currentTables: { id: string; number: string; capacity: number; placeName: string }[];
  loadingCurrentTables: boolean;
  onDelete: (tableId: string) => void;
}

function TableSelector({ field, form, loadingTables, availableTables, searchAvailableTables }: TableSelectorProps) {
  const [isSearching, setIsSearching] = useState(false);

  const handleSearchTables = async () => {
    setIsSearching(true);

    try {
      // Obtener los valores actuales del formulario
      const reservationDate = form.getValues('reservationDate');
      const reservationTime = form.getValues('reservationTime');
      const numberOfPeople = form.getValues('numberOfPeople');
      const estimatedDuration = form.getValues('estimatedDuration');

      // Validar que tengamos todos los datos necesarios
      if (!reservationDate || !reservationTime || !numberOfPeople) {
        toast.error('Por favor, complete la fecha, hora y número de personas antes de buscar mesas.');
        return;
      }

      // Llamar a la función del hook para buscar mesas disponibles
      await searchAvailableTables(reservationDate, reservationTime, numberOfPeople, estimatedDuration);
    } catch (error) {
      console.error('Error al buscar mesas disponibles:', error);
      toast.error('Error al buscar mesas disponibles. Por favor, inténtelo de nuevo.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Button
          type="button"
          className="bg-green-600 text-white hover:bg-green-700"
          size="sm"
          onClick={handleSearchTables}
          disabled={isSearching}
        >
          {isSearching ? 'Buscando...' : 'Buscar Mesas Disponibles'}
        </Button>
      </div>

      {loadingTables ? (
        <div>Cargando mesas disponibles...</div>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto p-2 border rounded">
          {availableTables.length > 0 ? (
            availableTables.map((table) => (
              <div key={table.id} className="flex items-center p-2 hover:bg-gray-50 rounded">
                <input
                  type="checkbox"
                  id={`table-${table.id}`}
                  value={table.id}
                  checked={field.value.includes(table.id)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      field.onChange([...field.value, table.id]);
                    } else {
                      field.onChange(field.value.filter((id: string) => id !== table.id));
                    }
                  }}
                  className="mr-2 h-4 w-4"
                />
                <label htmlFor={`table-${table.id}`} className="flex-1">
                  <span className="font-medium">{table.number}</span>
                  <span className="text-gray-600 ml-2">({table.capacity} personas)</span>
                  <span className="text-gray-500 ml-2">- {table.placeName}</span>
                </label>
              </div>
            ))
          ) : (
            <div className="text-gray-500 italic p-2">No hay mesas disponibles para los criterios seleccionados.</div>
          )}
        </div>
      )}
    </div>
  );
}

function CurrentTableSelector({ currentTables, loadingCurrentTables, onDelete }: CurrentTableSelectorProps) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium">Mesas Asignadas Actualmente</h4>

      {loadingCurrentTables ? (
        <div>Cargando mesas asignadas...</div>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto p-2 border rounded border-green-200 bg-green-50">
          {currentTables.length > 0 ? (
            currentTables.map((table) => (
              <div key={table.id} className="flex items-center p-2 rounded bg-white border">
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center mr-2">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <label className="flex-1">
                  <span className="font-medium">{table.number}</span>
                  <span className="text-gray-600 ml-2">({table.capacity} personas)</span>
                  <span className="text-gray-500 ml-2">- {table.placeName}</span>
                </label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(table.id)}
                  className="ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          ) : (
            <div className="text-gray-500 italic p-2">No hay mesas asignadas.</div>
          )}
        </div>
      )}
    </div>
  );
}

export function ReservationForm({ initialData }: ReservationFormProps) {
  const {
    form,
    customers,
    loadingCustomers,
    availableTables,
    loadingTables,
    currentTables,
    loadingCurrentTables,
    isSubmitting,
    handleSubmit,
    onCancel,
    searchAvailableTables,
    onDeleteTable,
  } = useReservationForm({ initialData });

  const pathname = usePathname();

  // La URL de callback es la ruta actual para que el usuario regrese aquí después de gestionar clientes
  const callbackUrl = pathname || '';

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormItem>
            <FormLabel>Cliente</FormLabel>
            <CustomerSelector
              onSelectCustomer={(id) => form.setValue('customerId', id)}
              customers={customers}
              loadingCustomers={loadingCustomers}
              currentValue={form.watch('customerId')}
              callbackUrl={callbackUrl}
              control={form.control}
            />
          </FormItem>

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione el estado" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="confirmed">Confirmada</SelectItem>
                    <SelectItem value="cancelled">Cancelada</SelectItem>
                    <SelectItem value="completed">Completada</SelectItem>
                    <SelectItem value="no-show">No asistió</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="reservationDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fecha de Reserva</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="reservationTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hora de Reserva</FormLabel>
                <FormControl>
                  <Input type="time" {...field} />
                </FormControl>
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
                  <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value))} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="estimatedDuration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duración Estimada (minutos)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value))} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="tableId"
            render={({ field }) => (
              <FormItem className={initialData ? 'md:col-span-2' : ''}>
                <FormLabel>Mesas</FormLabel>
                {initialData ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <CurrentTableSelector
                      currentTables={currentTables}
                      loadingCurrentTables={loadingCurrentTables}
                      onDelete={onDeleteTable}
                    />
                    <TableSelector
                      field={field}
                      form={form}
                      loadingTables={loadingTables}
                      availableTables={availableTables}
                      searchAvailableTables={searchAvailableTables}
                    />
                  </div>
                ) : (
                  <TableSelector
                    field={field}
                    form={form}
                    loadingTables={loadingTables}
                    availableTables={availableTables}
                    searchAvailableTables={searchAvailableTables}
                  />
                )}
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
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (initialData ? 'Actualizando...' : 'Creando...') : initialData ? 'Actualizar' : 'Crear'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
