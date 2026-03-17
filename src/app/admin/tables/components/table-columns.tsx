'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ITable_Place } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditTable: (table: ITable_Place) => void,
  isDeletePending?: boolean,
): ColumnDef<ITable_Place>[] => [
  {
    accessorKey: 'number',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Número
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('number')}</div>,
  },
  {
    accessorKey: 'capacity',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Capacidad
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('capacity')}</div>,
  },
  {
    accessorKey: 'placeName',
    header: 'Área o Ambiente',
    cell: ({ row }) => <div>{row.getValue('placeName') || '-'}</div>,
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
      const table = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            id="editTables"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditTable(table)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(table.id)}
            disabled={isDeletePending}
          >
            {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      );
    },
  },
];