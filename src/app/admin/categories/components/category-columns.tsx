'use client';

import { ColumnDef } from '@tanstack/react-table';
import { IInventoryCategory } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditCategory: (category: IInventoryCategory) => void,
  isDeletePending?: boolean,
): ColumnDef<IInventoryCategory>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Categoria
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'description',
    header: 'Descripción',
    cell: ({ row }) => <div className="max-w-xs truncate">{row.getValue('description') || '-'}</div>,
  },
  {
    accessorKey: 'isNutritional',
    header: 'Nutricional',
    cell: ({ row }) => (
      <div>
        {row.getValue('isNutritional') ? (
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
    accessorKey: 'createdAt',
    header: 'Fecha de creación',
    cell: ({ row }) => {
      const date = new Date(row.getValue('createdAt'));
      return <div>{date.toLocaleDateString()}</div>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const category = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            id="editCategories"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditCategory(category)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(category.id)}
            disabled={isDeletePending}
          >
            {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      );
    },
  },
];
