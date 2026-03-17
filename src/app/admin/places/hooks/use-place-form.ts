'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IPlace } from '@/interfaces';

const placeSchema = z.object({
  place: z.string().min(1, 'El nombre es requerido'),
  description: z.string().optional(),
  isActive: z.boolean(),
});

type PlaceFormValues = z.infer<typeof placeSchema>;

interface PlaceFormProps {
  onSubmit: (data: IPlace) => void;
  initialData?: IPlace;
}

export const usePlaceForm = ({ onSubmit, initialData }: PlaceFormProps) => {
  const form = useForm<PlaceFormValues>({
    resolver: zodResolver(placeSchema),
    defaultValues: {
      place: initialData?.name || '',
      description: initialData?.description || '',
      isActive: initialData?.isActive !== undefined ? initialData?.isActive : true,
    },
  });

  const handleSubmit = (data: PlaceFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevos lugares
      name: data.place,
      description: data.description,
      isActive: data.isActive,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    });
  };

  return {
    form,
    handleSubmit,
  };
};
