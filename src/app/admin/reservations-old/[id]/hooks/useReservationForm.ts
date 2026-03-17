'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IReservation, ICustomer } from '@/interfaces';

import { getCustomerAll } from '@/actions/customer/get-customer';
import { getAvailableTables } from '@/actions/reservation/get-available-tables';
import { getTablesByReservationId } from '@/actions/reservation/get-tables-by-ids';
import { insReservation } from '@/actions/reservation/ins-reservation';
import { setReservation } from '@/actions/reservation/set-reservation';

import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const reservationSchema = z.object({
  customerId: z.string().min(1, 'El cliente es requerido'),
  reservationDate: z.string().min(1, 'La fecha es requerida'),
  reservationTime: z.string().min(1, 'La hora es requerida'),
  numberOfPeople: z.number().min(1, 'El número de personas debe ser al menos 1'),
  specialRequests: z.string().optional(),
  status: z.string().min(1, 'El estado es requerido'),
  estimatedDuration: z.number().min(1, 'La duración estimada debe ser al menos 1 minuto'),
  tableId: z.array(z.string()).min(1, 'Debe seleccionar al menos una mesa'),
});

type ReservationFormValues = z.infer<typeof reservationSchema>;

interface UseReservationFormProps {
  initialData?: IReservation | null;
}

export function useReservationForm({ initialData }: UseReservationFormProps) {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [errorCustomers, setErrorCustomers] = useState<string | null>(null);
  const [availableTables, setAvailableTables] = useState<
    { id: string; number: string; capacity: number; placeName: string }[]
  >([]);
  const [loadingTables, setLoadingTables] = useState(false);
  const [errorTables, setErrorTables] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedPeople, setSelectedPeople] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTables, setCurrentTables] = useState<
    { id: string; number: string; capacity: number; placeName: string }[]
  >([]);
  const [loadingCurrentTables, setLoadingCurrentTables] = useState(false);

  const router = useRouter();

  const form = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerId: initialData?.customerId || '',
      reservationDate: initialData?.reservationDateTime
        ? dayjs(initialData.reservationDateTime).format('YYYY-MM-DD')
        : '',
      reservationTime: initialData?.reservationDateTime
        ? dayjs(initialData.reservationDateTime).format('HH:mm')
        : '',
      numberOfPeople: initialData?.numberOfPeople || 1,
      specialRequests: initialData?.specialRequests || '',
      status: initialData?.status || 'confirmed',
      estimatedDuration: initialData?.estimatedDuration || 120,
      tableId: [], // TODO: Obtener mesas asignadas de la BD
    },
  });

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const data = await getCustomerAll();
        setCustomers(data);
      } catch (error) {
        console.error('Error fetching customers:', error);
        const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
        setErrorCustomers(errorMessage);
        toast.error('No se pudieron cargar los clientes');
      } finally {
        setLoadingCustomers(false);
      }
    };

    fetchCustomers();
  }, []);

  useEffect(() => {
    const fetchCurrentTables = async () => {
      if (initialData?.id) {
        setLoadingCurrentTables(true);
        try {
          const tables = await getTablesByReservationId(initialData.id);
          setCurrentTables(tables);
        } catch (error) {
          console.error('Error fetching current tables:', error);
          toast.error('No se pudieron cargar las mesas asignadas');
          setCurrentTables([]);
        } finally {
          setLoadingCurrentTables(false);
        }
      }
    };

    fetchCurrentTables();
  }, [initialData?.id]);

  useEffect(() => {
    const date = form.watch('reservationDate');
    const time = form.watch('reservationTime');
    const people = form.watch('numberOfPeople');

    if (date && time && people) {
      setSelectedDate(date);
      setSelectedTime(time);
      setSelectedPeople(people);
    }
  }, [form]);

  useEffect(() => {
    const fetchAvailableTables = async () => {
      if (selectedDate && selectedTime && selectedPeople) {
        setLoadingTables(true);
        try {
          const reservationDateTime = dayjs(`${selectedDate} ${selectedTime}`).toDate();
          console.log(reservationDateTime.toDateString());
          const tables = await getAvailableTables(selectedPeople, reservationDateTime);
          setAvailableTables(tables);
        } catch (error) {
          console.error('Error fetching available tables:', error);
          const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
          setErrorTables(errorMessage);
          toast.error('No se pudieron cargar las mesas disponibles');
          setAvailableTables([]);
        } finally {
          setLoadingTables(false);
        }
      }
    };

    fetchAvailableTables();
  }, [selectedDate, selectedTime, selectedPeople]);

  const handleSubmit = async (data: ReservationFormValues) => {
    setIsSubmitting(true);

    try {
      // Formatear los datos para la reserva
      const reservationData: IReservation = {
        id: initialData?.id || '', // Para nuevas reservas, se generará en la BD
        customerId: data.customerId,
        reservationDateTime: dayjs(`${data.reservationDate} ${data.reservationTime}`).toDate(),
        numberOfPeople: data.numberOfPeople,
        specialRequests: data.specialRequests || null,
        status: data.status,
        estimatedDuration: data.estimatedDuration,
        createdAt: initialData?.createdAt || new Date(),
        updatedAt: new Date(),
      };

      if (reservationData.id) {
        // Actualizar reserva existente
        await setReservation(reservationData, data.tableId);
        toast.success('Reserva actualizada', {
          description: 'Los cambios se han guardado exitosamente',
        });
      } else {
        // Crear nueva reserva
        await insReservation(reservationData, data.tableId);
        toast.success('Reserva creada', {
          description: 'La reserva se ha creada exitosamente',
        });
      }

      // Redirigir de vuelta a la lista de reservas
      router.push('/admin/reservations');
      //  router.refresh();
    } catch (error) {
      console.error('Error al guardar la reserva:', error);
      toast.error('Error', {
        description: error instanceof Error ? error.message : 'Ocurrió un error al guardar la reserva',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onCancel = () => {
    router.push('/admin/reservations');
  };

  const searchAvailableTables = async (date: string, time: string, people: number, duration: number) => {
    if (!date || !time || !people) {
      console.warn('Faltan datos para buscar mesas disponibles');
      return [];
    }

    setLoadingTables(true);
    try {
      const reservationDateTime = dayjs(`${date} ${time}`).toDate();
      const tables = await getAvailableTables(people, reservationDateTime, duration, initialData?.id);
      setAvailableTables(tables);
      return tables;
    } catch (error) {
      console.error('Error fetching available tables:', error);
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      setErrorTables(errorMessage);
      toast.error('No se pudieron cargar las mesas disponibles');
      setAvailableTables([]);
      return [];
    } finally {
      setLoadingTables(false);
    }
  };

  const onDeleteTable = (tableId: string) => {
    setCurrentTables((prev) => prev.filter((t) => t.id !== tableId));
    form.setValue(
      'tableId',
      form.getValues('tableId').filter((id) => id !== tableId),
    );
  };

  return {
    form,
    customers,
    loadingCustomers,
    errorCustomers,
    availableTables,
    loadingTables,
    errorTables,
    currentTables,
    loadingCurrentTables,
    isSubmitting,
    searchAvailableTables,
    handleSubmit: form.handleSubmit(handleSubmit),
    onCancel,
    onDeleteTable,
  };
}
