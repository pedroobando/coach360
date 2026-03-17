'use client';

import { IInventory, IInventoryCategory } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useProductForm } from '../hooks/use-products-form';
import { useEffect, useState } from 'react';
import { getInventoryCategorAll } from '@/actions';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
// import { Switch } from '@/components/ui/switch';

interface ProductFormProps {
  onSubmit: (data: IInventory) => void;
  onCancel: () => void;
  initialData?: IInventory;
  isEdit?: boolean;
  isPending?: boolean;
}

export function ProductForm({ onSubmit, onCancel, initialData, isEdit = false, isPending = false }: ProductFormProps) {
  const { form, handleSubmit } = useProductForm({ onSubmit, initialData });
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categories, setCategories] = useState<IInventoryCategory[]>([]);
  // const [caplaces, setPlaces] = useState<IPlace[]>([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const placesData = await getInventoryCategorAll();
        setCategories(placesData);
      } catch (error) {
        console.error('Error al cargar los lugares:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchPlaces();
  }, []);

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Área o Ambiente *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione una categoria" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {loadingCategories ? (
                      <SelectItem value="1" disabled>
                        Cargando...
                      </SelectItem>
                    ) : (
                      categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="product"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre o descripcion del producto" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cantidad</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Cantidad de producto"
                    type="number"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="minQuantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cantidad Minima</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Cantidad minima de producto"
                    type="number"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tipo de producto</FormLabel>
                <FormControl>
                  <Input placeholder="Tipo de producto" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

          <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Unidad de medida</FormLabel>
                <FormControl>
                  <Input placeholder="lts / und / copas / ml / etc." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* <FormField
            control={form.control}
            name="unit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                  <Textarea placeholder="Descripción de la categoria de inventario" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          /> */}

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
              Producto
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
