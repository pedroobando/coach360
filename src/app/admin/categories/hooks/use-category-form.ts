'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IInventoryCategory } from '@/interfaces';

const categorySchema = z.object({
  category: z.string().min(1, 'El nombre de la categoria es requerido'),
  description: z.string().optional(),
  isNutritional: z.boolean(),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface CategoryFormProps {
  onSubmit: (data: IInventoryCategory) => void;
  initialData?: IInventoryCategory;
}

export const useCategoryForm = ({ onSubmit, initialData }: CategoryFormProps) => {
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      category: initialData?.name || '',
      description: initialData?.description || '',
      isNutritional: initialData?.isNutritional !== undefined ? initialData?.isNutritional : true,
    },
  });

  const handleSubmit = (data: CategoryFormValues) => {
    if (initialData) {
      // Update
      onSubmit({
        id: initialData.id,
        name: data.category,
        description: data.description || null,
        isNutritional: data.isNutritional,
        createdAt: initialData.createdAt,
        updatedAt: new Date(),
      });
    } else {
      // Create
      onSubmit({
        id: '',
        name: data.category,
        description: data.description || null,
        isNutritional: data.isNutritional,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }
  };

  return { form, handleSubmit };
};
