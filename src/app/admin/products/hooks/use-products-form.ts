'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IInventory } from '@/interfaces';

const productSchema = z.object({
  product: z.string().min(1, 'El nombre de la categoria es requerido'),
  unit: z.string().min(1, 'La unidad es requerida'),
  // type: z.string().min(1, 'Indique el tipo de producto'),
  // quantity: z.number().min(0,'La '),
  minQuantity: z.number().min(0, 'Cantidad minima debe ser mayor o igual a ceros (0)'),
  isActive: z.boolean(),
  categoryId: z.string().min(1, 'Debe elegir la categoria del producto'),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  onSubmit: (data: IInventory) => void;
  initialData?: IInventory;
}

export const useProductForm = ({ onSubmit, initialData }: ProductFormProps) => {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      product: initialData?.name || '',
      categoryId: initialData?.categoryId || '',
      minQuantity: initialData?.minQuantity || 0,
      isActive: initialData?.isActive !== undefined ? initialData?.isActive : true,
      unit: initialData?.unit || 'und',
    },
  });

  const handleSubmit = (data: ProductFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevos lugares
      name: data.product,
      categoryId: data.categoryId || 'aaad68ad-f008-46a5-bc58-8b1a29c38b44',
      isActive: data.isActive,
      minQuantity: data.minQuantity,
      unit: data.unit,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    });
  };

  return { form, handleSubmit };
};
