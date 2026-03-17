'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

import { useCustomerForm } from '../hooks/use-customer-form';
import { ICustomer } from '@/interfaces';

interface CustomerFormProps {
  onSubmit: (data: ICustomer) => void;
  onCancel: () => void;
  initialData?: ICustomer;
  isEdit?: boolean;
  isPending?: boolean;
}

export function CustomerForm({
  onSubmit,
  onCancel,
  initialData,
  isEdit = false,
  isPending = false,
}: CustomerFormProps) {
  const { form, handleSubmit } = useCustomerForm({ onSubmit, initialData });

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="customer"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del cliente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dni"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cedula / Pasaporte / Dni</FormLabel>
                <FormControl>
                  <Input placeholder="Identificación del cliente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email del cliente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Teléfono</FormLabel>
                <FormControl>
                  <Input placeholder="Teléfono del cliente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dirección</FormLabel>
                <FormControl>
                  <Input placeholder="Dirección del cliente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="vip"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-md border p-3 gap-4">
                <div className="space-y-0.5">
                  <FormLabel>Cliente VIP</FormLabel>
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
}
