'use client';

import { ColumnDef } from '@tanstack/react-table';
import { IReservation_DTOGet } from '@/interfaces';

import dayjs from 'dayjs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, CalendarDaysIcon, UserRoundIcon, TimerResetIcon, Trash2, Receipt } from 'lucide-react';

import { formatDuration } from '@/utils/time-format';

export const getColumns = (
  onDelete: (reservation: IReservation_DTOGet) => void,
  onPayment: (reservation: IReservation_DTOGet) => void,
): ColumnDef<IReservation_DTOGet>[] => [
  {
    accessorKey: 'customerName',
    header: ({ column }) => {
      return (
        <div
          className="flex items-center cursor-pointer"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Cliente
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </div>
      );
    },
    cell: ({ row }) => <div>{row.getValue('customerName')}</div>,
  },
  {
    accessorKey: 'reservationDateTime',
    header: ({ column }) => {
      return (
        <div
          className="flex items-center cursor-pointer"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          <CalendarDaysIcon className="mx-2 h-4 w-4" />
          <ArrowUpDown className="h-4 w-4" />
        </div>
      );
    },
    cell: ({ row }) => {
      const date = dayjs(row.getValue('reservationDateTime'));
      return <div>{date.format('DD/MM/YYYY HH:mm')}</div>;
    },
  },
  {
    accessorKey: 'numberOfPeople',
    header: () => <UserRoundIcon className="mx-2 h-4 w-4" />,
    cell: ({ row }) => <div>{row.getValue('numberOfPeople')}</div>,
  },
  {
    accessorKey: 'status',
    header: 'Estado',
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default';

      switch (status) {
        case 'confirmed':
          variant = 'default';
          break;
        case 'cancelled':
          variant = 'destructive';
          break;
        case 'completed':
          variant = 'secondary';
          break;
        case 'no-show':
          variant = 'outline';
          break;
        default:
          variant = 'default';
      }

      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    accessorKey: 'estimatedDuration',
    header: () => <TimerResetIcon className="mx-2 h-4 w-4" />,
    cell: ({ row }) => {
      const minutes = row.getValue('estimatedDuration') as number;
      return <div>{formatDuration(minutes)}</div>;
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const reservation = row.original;

      return (
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPayment(reservation)}
            className="text-xs font-medium border-green-500 text-green-700 hover:bg-green-50 transition-colors"
          >
            <Receipt className="h-3 w-3 mr-1" />
            Abono
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(reservation)}
            className="text-xs font-medium hover:bg-destructive/90 transition-colors"
          >
            <Trash2 className="h-3 w-3 mr-1" />
            Cancelar
          </Button>
        </div>
      );
    },
  },
];
