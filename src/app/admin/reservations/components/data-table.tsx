'use client';

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  getExpandedRowModel,
} from '@tanstack/react-table';

import { ChevronDown, ChevronUp, CalendarIcon } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Combobox } from '@/components/ui/combobox';

import { useState } from 'react';
import { IReservation_DTOGet } from '@/interfaces';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useCustomers } from '../hooks/use-customers';
import { ReservationDetailsRow } from './reservation-details-row';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  isLoading?: boolean;
  isPending?: {
    delete?: boolean;
  };
  onSearch?: () => void;
  dateDesde?: Date;
  customerId?: string; // Ahora es el ID del cliente seleccionado
  onDateChange?: (date: Date | undefined) => void;
  onCustomerIdChange?: (id: string) => void;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  isLoading = false,
  onSearch,
  dateDesde,
  customerId,
  onDateChange,
  onCustomerIdChange,
}: DataTableProps<TData, TValue>) {
  const { customerOptions } = useCustomers();

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [expanded, setExpanded] = useState({});

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      expanded,
    },
    enableExpanding: true,
  });

  return (
    <div>
      <div className="flex items-center py-4">
        <Combobox
          options={customerOptions}
          value={customerId || ''}
          onValueChange={(value) => onCustomerIdChange?.(value || '')}
          placeholder="Seleccionar cliente..."
          searchPlaceholder="Buscar cliente..."
          emptyMessage="No se encontraron clientes."
          className="w-[400px]"
        />
        <div className="ml-4">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={`w-[240px] justify-start text-left font-normal ${!dateDesde && 'text-muted-foreground'}`}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateDesde ? format(dateDesde, 'PPP', { locale: es }) : <span>Seleccionar fecha</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar mode="single" selected={dateDesde} onSelect={onDateChange} initialFocus />
            </PopoverContent>
          </Popover>
        </div>
        <div className="ml-4 flex">
          {/* confirmed, cancelled, completed, no-show */}
          <ButtonGroup>
            <Button variant={'outline'}>confirmed</Button>
            <Button variant={'outline'}>cancelled</Button>
            <Button variant={'outline'}>completed</Button>
            <Button variant={'outline'}>no-show</Button>
          </ButtonGroup>
        </div>
        <div className="ml-auto flex space-x-2">
          {onSearch && (
            <Button variant="default" onClick={onSearch}>
              Refrescar reservaciones
            </Button>
          )}
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  Cargando...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'} className="cursor-pointer">
                    {row.getVisibleCells().map((cell, index) => {
                      // La última celda es la de acciones, no debe expandir al hacer click
                      const isActionsCell = index === row.getVisibleCells().length - 1;
                      return (
                        <TableCell
                          key={cell.id}
                          onClick={!isActionsCell ? () => row.toggleExpanded() : undefined}
                          className={!isActionsCell ? 'cursor-pointer' : ''}
                        >
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      );
                    })}
                    <TableCell onClick={() => row.toggleExpanded()}>
                      {row.getIsExpanded() ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </TableCell>
                  </TableRow>
                  {row.getIsExpanded() && (
                    <TableRow>
                      <TableCell colSpan={columns.length + 1}>
                        <ReservationDetailsRow
                          reservation={row.original as IReservation_DTOGet & { phone?: string; dni?: string }}
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length + 1} className="h-24 text-center">
                  Sin resultados
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

// Agregar React al scope
import React from 'react';
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group';
