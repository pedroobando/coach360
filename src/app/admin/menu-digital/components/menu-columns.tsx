'use client';

import { ColumnDef } from '@tanstack/react-table';
import { IMenuDigital } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { ArrowUpDown, Edit, ImagePlusIcon, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditCategory: (menuDigital: IMenuDigital) => void,
  onEditImage: (menuId: string) => void,
  isDeletePending?: boolean,
): ColumnDef<IMenuDigital>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Menu
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'categoryName',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Categoria
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('categoryName')}</div>,
  },
  {
    accessorKey: 'description',
    header: 'Descripción',
    cell: ({ row }) => <div className="max-w-xs truncate">{row.getValue('description') || '-'}</div>,
  },
  {
    accessorKey: 'isSuggestion',
    header: 'Sugerido',
    cell: ({ row }) => (
      <div>
        {row.getValue('isSuggestion') ? (
          <Badge variant="outline" className="bg-blue-700 text-white">
            Sí
          </Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'isAvailable',
    header: 'Disponible',
    cell: ({ row }) => (
      <div>
        {row.getValue('isAvailable') ? (
          <Badge variant="outline" className="bg-green-700 text-white">
            Sí
          </Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        )}
      </div>
    ),
  },
  {
    accessorKey: 'isCustomMenu',
    header: 'Instrucciones',
    cell: ({ row }) => (
      <div>
        {row.getValue('isCustomMenu') ? (
          <Badge variant="outline" className="bg-green-700 text-white">
            Sí
          </Badge>
        ) : (
          <Badge variant="secondary">No</Badge>
        )}
      </div>
    ),
  },
  // {
  //   accessorKey: 'createdAt',
  //   header: 'Fecha de creación',
  //   cell: ({ row }) => {
  //     const date = new Date(row.getValue('createdAt'));
  //     return <div>{date.toLocaleDateString()}</div>;
  //   },
  // },
  {
    id: 'actions',
    cell: ({ row }) => {
      const menuDigital = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            id="editImages"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditImage(menuDigital.id)}
          >
            <ImagePlusIcon className="h-4 w-4" />
          </Button>
          <Button
            id="editCategories"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditCategory(menuDigital)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(menuDigital.id)}
            disabled={isDeletePending}
          >
            {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      );
    },
  },
];
