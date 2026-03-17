'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IMenuCategory } from '@/interfaces';

const categorySchema = z.object({
  menuCategory: z.string().min(1, 'El nombre de la categoria es requerido'),
  orderInMenu: z.number().min(1, 'El orden es requerido, esto indica la posicion en el menu digital'),
  description: z.string().optional(),
  isActive: z.boolean(),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface CategoryFormProps {
  onSubmit: (data: IMenuCategory) => void;
  initialData?: IMenuCategory;
}

export const useCategoryForm = ({ onSubmit, initialData }: CategoryFormProps) => {
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      menuCategory: initialData?.name || '',
      description: initialData?.description || '',
      orderInMenu: initialData?.orderInMenu || 1,
      isActive: initialData?.isActive !== undefined ? initialData?.isActive : true,
      // isNutritional: initialData?.isNutritional !== undefined ? initialData?.isNutritional : true,
    },
  });

  const handleSubmit = (data: CategoryFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevos lugares
      name: data.menuCategory,
      description: data.description || '',
      orderInMenu: data.orderInMenu || 1,
      isActive: data.isActive,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    });
  };

  return { form, handleSubmit };
};
