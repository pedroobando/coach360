'use client';

import { IPlace } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { usePlaceForm } from '../hooks/use-place-form';

interface PlaceFormProps {
  onSubmit: (data: IPlace) => void;
  onCancel: () => void;
  initialData?: IPlace;
  isEdit?: boolean;
  isPending?: boolean;
}

export function PlaceForm({ onSubmit, onCancel, initialData, isEdit = false, isPending = false }: PlaceFormProps) {
  const { form, handleSubmit } = usePlaceForm({ onSubmit, initialData });

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="place"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del área o ambiente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                  <Textarea placeholder="Descripción del área o ambiente" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {!isEdit && (
            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => <input type="hidden" value="true" onChange={() => field.onChange(true)} />}
            />
          )}
          {isEdit && (
            <FormField
              control={form.control}
              name="isActive"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center rounded-lg border p-3 gap-6">
                  <div className="space-y-0.5">
                    <FormLabel>Activo</FormLabel>
                  </div>
                  <FormControl>
                    <Switch id="sweditIsActive" checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <span className="mr-2">Cargando...</span>
                </>
              ) : isEdit ? (
                'Actualizar'
              ) : (
                'Crear'
              )}{' '}
              Area o Ambiente
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
