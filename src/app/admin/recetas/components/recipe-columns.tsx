'use client';

import { ColumnDef } from '@tanstack/react-table';
import { IMenuDigital_Recipe } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditRecipe: (menuItem: IMenuDigital_Recipe) => void,
  isDeletePending?: boolean,
): ColumnDef<IMenuDigital_Recipe>[] => [
  {
    accessorKey: 'categoryName',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Categoría
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div className="font-medium">{row.getValue('categoryName')}</div>,
  },
  {
    accessorKey: 'menuDigitalName',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Platillo
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div className="font-medium">{row.getValue('menuDigitalName')}</div>,
  },
  {
    id: 'recipeStatus',
    header: 'Estado Receta',
    cell: ({ row }) => {
      const menuItem = row.original;
      const hasRecipe = !!menuItem.recipeId;

      return (
        <div>
          {hasRecipe ? (
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              Con Receta
            </Badge>
          ) : (
            <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
              Sin Receta
            </Badge>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'preparationMode',
    header: 'Modo de Preparación',
    cell: ({ row }) => <div className="max-w-xs truncate">{row.getValue('preparationMode') || '-'}</div>,
  },
  {
    accessorKey: 'createdAt',
    header: 'Fecha de Creación',
    cell: ({ row }) => {
      const date = new Date(row.getValue('createdAt'));
      return <div>{date.toLocaleDateString()}</div>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const menuItem = row.original;
      const hasRecipe = !!menuItem.recipeId;

      return (
        <div className="flex space-x-2">
          <Button
            id="manageRecipe"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditRecipe(menuItem)}
          >
            {hasRecipe ? <Edit className="h-4 w-4" /> : <span className="text-xs">+</span>}
          </Button>
          {hasRecipe && (
            <Button
              variant="outline"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onDelete(menuItem.recipeId)}
              disabled={isDeletePending}
            >
              {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
            </Button>
          )}
        </div>
      );
    },
  },
];
