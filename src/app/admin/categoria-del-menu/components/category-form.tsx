'use client';

import { IMenuCategory } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCategoryForm } from '../hooks/use-category-form';
import { Switch } from '@/components/ui/switch';

interface CategoryFormProps {
  onSubmit: (data: IMenuCategory) => void;
  onCancel: () => void;
  initialData?: IMenuCategory;
  isEdit?: boolean;
  isPending?: boolean;
}

export function CategoryForm({
  onSubmit,
  onCancel,
  initialData,
  isEdit = false,
  isPending = false,
}: CategoryFormProps) {
  const { form, handleSubmit } = useCategoryForm({ onSubmit, initialData });

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="menuCategory"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre de la categoria de menu digital" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="orderInMenu"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Orden en el menu *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type={'number'}
                    placeholder="1, 10, 20, ... 1000"
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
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
                  <Textarea placeholder="Descripción de la categoria del menu" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-lg border p-3 gap-6">
                <div className="space-y-0.5">
                  <FormLabel>Categoria activada</FormLabel>
                </div>
                <FormControl>
                  <Switch id="sweditIsActive" checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* {!isEdit && (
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
          )} */}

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
              Categoria del Menu
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
