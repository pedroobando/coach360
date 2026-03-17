'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ICustomer } from '@/interfaces';
import { useRouter, useSearchParams } from 'next/navigation';

const customerSchema = z.object({
  customer: z.string().min(1, 'El nombre del cliente es requerido'),
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  dni: z.string().min(6, 'El dni, cedula de identidad, pasaporte o identificacion es requerida'),
  phone: z.string().optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  vip: z.boolean(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

interface CustomerFormProps {
  onSubmit: (data: ICustomer) => void;
  initialData?: ICustomer;
}

export const useCustomerForm = ({ onSubmit, initialData }: CustomerFormProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const callbackUrl = searchParams.get('callback');

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      customer: initialData?.name || '',
      dni: initialData?.dni || '',
      email: initialData?.email || '',
      phone: initialData?.phone || '',
      address: initialData?.address || '',
      vip: initialData?.vip !== undefined ? initialData?.vip : false,
    },
  });

  const handleSubmit = (data: CustomerFormValues) => {
    onSubmit({
      id: initialData?.id || '', // El ID se establecerá en el servidor para nuevos clientes
      name: data.customer,
      dni: data.dni,
      email: data.email || '',
      phone: data.phone || null,
      address: data.address || null,
      vip: data.vip,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    });

    // Si hay un callbackUrl, redirigir a esa URL después de guardar
    if (callbackUrl) {
      router.push(decodeURIComponent(callbackUrl));
    }
  };

  return { form, handleSubmit };
};
