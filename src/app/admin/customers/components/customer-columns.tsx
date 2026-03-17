'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ICustomer } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';

export const getColumns = (
  onDelete: (id: string) => void,
  onEditCustomer: (customer: ICustomer) => void,
  isDeletePending?: boolean,
): ColumnDef<ICustomer>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Nombre
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('name')}</div>,
  },
  {
    accessorKey: 'dni',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Identificacion
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('dni')}</div>,
  },
  {
    accessorKey: 'email',
    header: ({ column }) => {
      return (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue('email') || '-'}</div>,
  },
  {
    accessorKey: 'phone',
    header: 'Teléfono',
    cell: ({ row }) => <div>{row.getValue('phone') || '-'}</div>,
  },
  // {
  //   accessorKey: 'address',
  //   header: 'Dirección',
  //   cell: ({ row }) => <div>{row.getValue('address') || '-'}</div>,
  // },
  {
    accessorKey: 'vip',
    header: 'VIP',
    cell: ({ row }) => (
      <div>
        {row.getValue('vip') ? (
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
      const customer = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            id="editCustomers"
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onEditCustomer(customer)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => onDelete(customer.id)}
            disabled={isDeletePending}
          >
            {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      );
    },
  },
];
