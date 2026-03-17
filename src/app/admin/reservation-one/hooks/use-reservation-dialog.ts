'use client';

import { useState, useEffect } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ICustomer, IReservation } from '@/interfaces';
import { getCustomerAll } from '@/actions/customer/get-customer';
import { insReservation } from '@/actions/reservation/ins-reservation';
import { toast } from 'sonner';

const reservationSchema = z.object({
  customerId: z.string().min(1, 'El cliente es requerido'),
  numberOfPeople: z.number().min(1, 'El número de personas debe ser al menos 1'),
  specialRequests: z.string().optional(),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

export interface UseReservationDialogReturn {
  customers: ICustomer[];
  loadingCustomers: boolean;
  isSubmitting: boolean;
  form: UseFormReturn<ReservationFormValues>;
  handleNewCustomer: () => void;
  handleRefreshCustomers: () => Promise<void>;
  handleSubmit: (data: ReservationFormValues) => Promise<void>;
  handleCancel: () => void;
}

export const useReservationDialog = (
  open: boolean,
  selectionData: {
    tableIds: string[];
    tableNumbers: string[];
    date: string;
    startTime: string;
    endTime: string;
    durationInHours: number;
  },
  onOpenChange: (open: boolean) => void,
  onReservationSuccess?: () => void
): UseReservationDialogReturn => {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerId: '',
      numberOfPeople: 1,
      specialRequests: '',
    },
  });

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const data = await getCustomerAll();
        setCustomers(data);
      } catch (error) {
        console.error('Error fetching customers:', error);
        toast.error('No se pudieron cargar los clientes');
      } finally {
        setLoadingCustomers(false);
      }
    };

    if (open) {
      fetchCustomers();
      form.reset();
    }
  }, [open, form]);

  const handleNewCustomer = () => {
    window.open('/admin/customers', '_blank');
  };

  const handleRefreshCustomers = async () => {
    setLoadingCustomers(true);
    try {
      const data = await getCustomerAll();
      setCustomers(data);
      toast.success('Lista de clientes actualizada');
    } catch (error) {
      console.error('Error refreshing customers:', error);
      toast.error('Error al actualizar la lista de clientes');
    } finally {
      setLoadingCustomers(false);
    }
  };

  const handleSubmit = async (data: ReservationFormValues) => {
    setIsSubmitting(true);

    try {
      const reservationData: IReservation = {
        id: '', // Se generará en la base de datos
        customerId: data.customerId,
        reservationDateTime: new Date(`${selectionData.date}T${selectionData.startTime}:00`),
        numberOfPeople: data.numberOfPeople,
        specialRequests: data.specialRequests || null,
        status: 'confirmed',
        estimatedDuration: selectionData.durationInHours * 60,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await insReservation(reservationData, selectionData.tableIds);

      // Obtener nombre del cliente para el mensaje
      const customer = customers.find(c => c.id === data.customerId);
      const customerName = customer ? customer.name : 'Cliente';

      toast.success('Reserva creada exitosamente', {
        description: `Mesas ${selectionData.tableNumbers.join(', ')} reservadas para ${customerName} el ${selectionData.date} a las ${selectionData.startTime}`,
      });

      form.reset();
      onOpenChange(false);
      
      // Llamar a la función de éxito para refrescar la disponibilidad
      if (onReservationSuccess) {
        onReservationSuccess();
      }
    } catch (error) {
      console.error('Error al crear la reserva:', error);
      toast.error('Error al crear la reserva', {
        description: error instanceof Error ? error.message : 'Ocurrió un error inesperado',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    form.reset();
    onOpenChange(false);
  };

  return {
    customers,
    loadingCustomers,
    isSubmitting,
    form,
    handleNewCustomer,
    handleRefreshCustomers,
    handleSubmit,
    handleCancel,
  };
};