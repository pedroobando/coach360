'use client';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useMenuForm } from '../hooks/use-menu-form';
import { Switch } from '@/components/ui/switch';
import { IMenuDigital } from '@/interfaces';
import { InputTag } from '@/components/input-tag/input-tag';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface MenuFormProps {
  onSubmit: (data: IMenuDigital) => void;
  onCancel: () => void;
  initialData?: IMenuDigital;
  isEdit?: boolean;
  isPending?: boolean;
}

export function MenuDigitalForm({ onSubmit, onCancel, initialData, isEdit = false, isPending = false }: MenuFormProps) {
  const { form, handleSubmit, categories, loadingCategories } = useMenuForm({ onSubmit, initialData });

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="categoryId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Categoria *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl className="w-full">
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
            name="menuDigital"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre *</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre del elemento del menú" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Descripción</FormLabel>
                <FormControl>
                  <Textarea placeholder="Descripción del elemento del menú" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Precio *</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="badges"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Caracteristicas</FormLabel>
                <FormControl>
                  <InputTag
                    id={'inp'}
                    {...field}
                    tags={field.value || []}
                    onTagsChange={field.onChange}
                    placeholder={`vegano, picante, tradicional, etc.`}
                    maxTags={4}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="isSuggestion"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-lg border p-3 gap-6">
                <div className="space-y-0.5">
                  <FormLabel>Sugerido</FormLabel>
                </div>
                <FormControl>
                  <Switch id="sweditIsSuggestion" checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isCustomMenu"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-lg border p-3 gap-6">
                <div className="space-y-0.5">
                  <FormLabel>Agregar Instrucciones</FormLabel>
                </div>
                <FormControl>
                  <Switch id="sweditIsCustomMenu" checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isAvailable"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center rounded-lg border p-3 gap-6">
                <div className="space-y-0.5">
                  <FormLabel>Disponible</FormLabel>
                </div>
                <FormControl>
                  <Switch id="sweditIsActive" checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col sm:flex-row justify-end gap-2 pt-4 md:col-span-2">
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
              Elemento del Menú
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
