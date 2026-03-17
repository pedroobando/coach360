'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IPaymentMethod } from '@/interfaces';

const paymentMethodSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  context: z.string().optional().or(z.literal('')),
  bank: z.string().optional().or(z.literal('')),
  isActive: z.boolean(),
});

type PaymentMethodFormValues = z.infer<typeof paymentMethodSchema>;

interface PaymentMethodFormProps {
  onSubmit: (data: IPaymentMethod) => void;
  initialData?: IPaymentMethod;
}

export const usePaymentMethodForm = ({ onSubmit, initialData }: PaymentMethodFormProps) => {
  const form = useForm<PaymentMethodFormValues>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: {
      name: initialData?.name || '',
      context: initialData?.context || '',
      bank: initialData?.bank || '',
      isActive: initialData?.isActive !== undefined ? initialData?.isActive : true,
    },
  });

  const handleSubmit = (data: PaymentMethodFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevos métodos de pago
      name: data.name,
      context: data.context || null,
      bank: data.bank || null,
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
