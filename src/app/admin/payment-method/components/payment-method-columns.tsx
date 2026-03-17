'use client';

import { memo, useCallback } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { IPaymentMethod } from '@/interfaces';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Edit, Trash2 } from 'lucide-react';

// Componente memoizado para acciones de tabla
const TableActions = memo(function TableActions({
  paymentMethod,
  onEdit,
  onDelete,
  isDeletePending
}: {
  paymentMethod: IPaymentMethod;
  onEdit: (paymentMethod: IPaymentMethod) => void;
  onDelete: (id: string) => void;
  isDeletePending?: boolean;
}) {
  const handleEdit = useCallback(() => onEdit(paymentMethod), [onEdit, paymentMethod]);
  const handleDelete = useCallback(() => onDelete(paymentMethod.id), [onDelete, paymentMethod.id]);

  return (
    <div className="flex space-x-2">
      <Button
        id="editPaymentMethods"
        variant="outline"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={handleEdit}
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={handleDelete}
        disabled={isDeletePending}
      >
        {isDeletePending ? <span className="h-4 w-4">Cargando...</span> : <Trash2 className="h-4 w-4" />}
      </Button>
    </div>
  );
});

export const getColumns = (
  onDelete: (id: string) => void,
  onEditPaymentMethod: (paymentMethod: IPaymentMethod) => void,
  isDeletePending?: boolean,
): ColumnDef<IPaymentMethod>[] => [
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
    accessorKey: 'context',
    header: 'Detalles de la Cuenta',
    cell: ({ row }) => <div>{row.getValue('context') || '-'}</div>,
  },
  {
    accessorKey: 'bank',
    header: 'Banco',
    cell: ({ row }) => <div>{row.getValue('bank') || '-'}</div>,
  },
  {
    accessorKey: 'isActive',
    header: 'Activo',
    cell: ({ row }) => (
      <div>
        {row.getValue('isActive') ? (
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
      const paymentMethod = row.original;
      return (
        <TableActions
          paymentMethod={paymentMethod}
          onEdit={onEditPaymentMethod}
          onDelete={onDelete}
          isDeletePending={isDeletePending}
        />
      );
    },
  },
];