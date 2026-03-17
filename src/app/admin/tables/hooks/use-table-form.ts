'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ITable, ITable_Place } from '@/interfaces';
import { IPlace } from '@/interfaces';

import { getPlaceAll } from '@/actions/place/get-place';

import { useEffect, useState } from 'react';

const tableSchema = z.object({
  number: z.string().min(1, 'El número de mesa es requerido'),
  capacity: z.number().min(1, 'La capacidad debe ser al menos 1'),
  placeId: z.string().min(1, 'El área o ambiente es requerido'),
  isActive: z.boolean(),
});

type TableFormValues = z.infer<typeof tableSchema>;

interface TableFormProps {
  onSubmit: (data: ITable) => void;
  initialData?: ITable_Place;
}

export const useTableForm = ({ onSubmit, initialData }: TableFormProps) => {
  const [places, setPlaces] = useState<IPlace[]>([]);
  const [loadingPlaces, setLoadingPlaces] = useState(true);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const placesData = await getPlaceAll(true);
        setPlaces(placesData);
      } catch (error) {
        console.error('Error al cargar los lugares:', error);
      } finally {
        setLoadingPlaces(false);
      }
    };

    fetchPlaces();
  }, []);

  const form = useForm<TableFormValues>({
    resolver: zodResolver(tableSchema),
    defaultValues: {
      number: initialData?.number ? String(initialData?.number) : '',
      capacity: initialData?.capacity || 1,
      placeId: initialData?.placeId || '',
      isActive: initialData?.isActive !== undefined ? initialData?.isActive : true,
    },
  });

  const handleSubmit = (data: TableFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevas mesas
      number: data.number,
      capacity: data.capacity,
      placeId: data.placeId,
      isActive: data.isActive,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    });
  };

  return {
    places,
    loadingPlaces,
    form,
    handleSubmit,
  };
};
