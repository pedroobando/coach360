'use client';

// import { memo } from 'react';
import { IPaymentMethod } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { usePaymentMethodForm } from '../hooks/use-payment-method-form';

interface PaymentMethodFormProps {
  onSubmit: (data: IPaymentMethod) => void;
  onCancel: () => void;
  initialData?: IPaymentMethod;
  isEdit?: boolean;
  isPending?: boolean;
}

export const PaymentMethodForm = ({
  onSubmit,
  onCancel,
  initialData,
  isEdit = false,
  isPending = false,
}: PaymentMethodFormProps) => {
  const { form, handleSubmit } = usePaymentMethodForm({ onSubmit, initialData });

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del método de pago" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="context"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Detalles de la Cuenta</FormLabel>
                <FormControl>
                  <Input placeholder="Detalles de la cuenta (opcional)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Banco</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del banco (opcional)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-md border p-3 gap-4">
                <div className="space-y-0.5">
                  <FormLabel>Método Activo</FormLabel>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (isEdit ? 'Actualizando...' : 'Creando...') : isEdit ? 'Actualizar' : 'Crear'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

// export default PaymentMethodFormComponent;
