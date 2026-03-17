'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { IMenuCategory, IMenuDigital } from '@/interfaces';
import { useEffect, useState } from 'react';
import { getMenuCategoryAll } from '@/actions';

const menuSchema = z.object({
  menuDigital: z.string().min(1, 'El nombre del elemento del menu es reguerido'),
  description: z.string().optional(),
  price: z.number().min(0, 'No puede existir un precio menor que cero (0)'),
  categoryId: z.string().min(1, 'Debe indicar la categoria donde estara este elemento'),
  isSuggestion: z.boolean(),
  isCustomMenu: z.boolean(),
  isAvailable: z.boolean(),
  badges: z.string().array().optional(),
});

type MenuFormValues = z.infer<typeof menuSchema>;

interface MenuFormProps {
  onSubmit: (data: IMenuDigital) => void;
  initialData?: IMenuDigital;
}

export const useMenuForm = ({ onSubmit, initialData }: MenuFormProps) => {
  const form = useForm<MenuFormValues>({
    resolver: zodResolver(menuSchema),
    defaultValues: {
      menuDigital: initialData?.name || '',
      description: initialData?.description || '',
      categoryId: initialData?.categoryId || '',
      price: initialData?.price || 0,
      isAvailable: initialData?.isAvailable ?? true,
      isSuggestion: initialData?.isSuggestion ?? false,
      isCustomMenu: initialData?.isCustomMenu ?? false,
      badges: initialData?.badges ?? [],
    },
  });

  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categories, setCategories] = useState<IMenuCategory[]>([]);
  // const [caplaces, setPlaces] = useState<IPlace[]>([]);

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const categoryData = await getMenuCategoryAll(true);
        setCategories(categoryData);
      } catch (error) {
        console.error('Error al cargar las categorias:', error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchPlaces();
  }, []);

   const handleSubmit = (data: MenuFormValues) => {
    const menuData: IMenuDigital = {
      id: initialData?.id || '',
      name: data.menuDigital,
      description: data.description || '',
      categoryId: data.categoryId,
      price: data.price < 0 ? 0 : data.price,
      badges: data.badges ?? [], // ← Array simple de strings
      isSuggestion: data.isSuggestion,
      isCustomMenu: data.isCustomMenu,
      isAvailable: data.isAvailable,
      createdAt: initialData?.createdAt || new Date(),
      updatedAt: new Date(),
    };

    onSubmit(menuData);
  };

  return {
    form,
    handleSubmit,
    loadingCategories,
    categories,
  };
};
