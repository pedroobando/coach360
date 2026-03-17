'use client';

import { ColumnDef } from '@tanstack/react-table';
import { IPlace } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditPlace: (place: IPlace) => void,
  isDeletePending?: boolean,
): ColumnDef<IPlace>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Área o Ambiente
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
    accessorKey: 'isActive',
    header: 'Activo',
    cell: ({ row }) => (
      <div>
        {row.getValue('isActive') ? <Badge variant="outline">Sí</Badge> : <Badge variant="destructive">No</Badge>}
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
      const place = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            id="editPlaces"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditPlace(place)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(place.id)}
            disabled={isDeletePending}
          >
            {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      );
    },
  },
];
