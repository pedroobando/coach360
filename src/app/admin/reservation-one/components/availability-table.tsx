'use client';

import { ITableAvailability } from '@/interfaces';
import { cn } from '@/lib/utils';
import { formatTime12h } from '@/utils';
import { PinIcon, Clock, MapPin, X } from 'lucide-react';
import { useAvailabilityTable, SelectionRange, MultiSelectionRange } from '../hooks/use-availability-table';

export interface Props {
  availability: ITableAvailability[];
  timeSlots: string[];
  isLoading?: boolean;
  onSelectionChange?: (selection: SelectionRange | MultiSelectionRange | null) => void;
  selectedDate?: Date;
}

export type { SelectionRange, MultiSelectionRange };

export function AvailabilityTable({ availability, timeSlots, isLoading, onSelectionChange, selectedDate }: Props) {
  const {
    selectedRange,
    multiSelection,
    isMouseDown,
    isCtrlPressed,
    handleCellMouseDown,
    handleCellMouseEnter,
    handleMouseUp,
    clearSelection,
    isCellSelected,
    isCellSelectionStart,
    isCellSelectionEnd,
  } = useAvailabilityTable(timeSlots, onSelectionChange);

  const isCellReserved = (tableId: string, timeIndex: number) => {
    const table = availability.find((t) => t.tableId === tableId);
    if (!table) return false;
    return table.reservedSlots.includes(timeSlots[timeIndex]);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-muted-foreground">Cargando disponibilidad...</div>
      </div>
    );
  }

  if (!availability || availability.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-muted-foreground">No hay mesas disponibles para la búsqueda seleccionada.</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {(selectedRange || multiSelection) && (
        <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg px-4 py-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <MapPin className="w-4 h-4" />
              <span className="font-semibold text-sm">
                {multiSelection
                  ? `${multiSelection.selections.length} mesa${
                      multiSelection.selections.length > 1 ? 's' : ''
                    } seleccionada${multiSelection.selections.length > 1 ? 's' : ''}`
                  : `Mesa ${selectedRange?.tableNumber}`}
              </span>
            </div>
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <Clock className="w-4 h-4" />
              <span className="font-medium text-sm">
                {formatTime12h(multiSelection ? multiSelection.globalStartTime : selectedRange!.startTime)} -{' '}
                {formatTime12h(multiSelection ? multiSelection.globalEndTime : selectedRange!.endTime)}
              </span>
            </div>
            <div className="text-sm text-emerald-600 dark:text-emerald-500">
              {multiSelection
                ? multiSelection.globalEndTimeIndex - multiSelection.globalStartTimeIndex + 1
                : selectedRange!.durationInHours}
              {(multiSelection
                ? multiSelection.globalEndTimeIndex - multiSelection.globalStartTimeIndex + 1
                : selectedRange!.durationInHours) === 1
                ? 'hora'
                : 'horas'}
            </div>
            {isCtrlPressed && (
              <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded border border-emerald-200 dark:border-emerald-800">
                <span className="font-medium">Modo múltiple activo</span>
                <span className="text-xs">(CTRL presionado)</span>
              </div>
            )}
          </div>
          <button
            onClick={clearSelection}
            className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 px-2 py-1 rounded transition-colors"
            aria-label="Limpiar selección"
          >
            <X className="w-3.5 h-3.5" />
            Limpiar
          </button>
        </div>
      )}

      {!selectedRange && !multiSelection && (
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          Haz clic y arrastra para seleccionar un rango de horas
          {isCtrlPressed && (
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
              • Mantén CTRL para selección múltiple
            </span>
          )}
        </div>
      )}

      <div className="overflow-x-auto pb-4 -mx-2 sm:mx-0 px-2 sm:px-0">
        <table className="w-full border-collapse min-w-[800px] sm:min-w-full">
          <thead>
            <tr>
              <th className="border px-4 py-3 text-left font-semibold min-w-[140px] sm:min-w-[180px] sticky left-0 bg-background shadow-sm z-10 text-xs sm:text-sm bg-card">
                Mesa
              </th>
              {timeSlots.map((slot) => (
                <th
                  key={slot}
                  className="border px-2 sm:px-3 py-2 sm:py-3 text-center font-semibold min-w-[50px] sm:min-w-[65px] text-xs sm:text-sm whitespace-nowrap"
                >
                  {formatTime12h(slot)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {availability.map((table) => (
              <tr key={table.tableId} className={cn(isMouseDown && 'select-none')}>
                <td className="border px-4 py-3 font-medium text-xs sm:text-sm min-w-[140px] sm:min-w-[180px] sticky left-0 bg-background shadow-sm z-10 bg-card">
                  <div className="flex flex-col">
                    <span className="font-semibold">
                      {table.tableNumber} -{' '}
                      <span className="font-light text-xs">
                        {table.capacity} persona{table.capacity > 1 ? 's' : ''}
                      </span>
                    </span>

                    <span className="text-muted-foreground text-xs">{table.placeName}</span>
                  </div>
                </td>
                {timeSlots.map((slot, slotIndex) => {
                  const isReserved = table.reservedSlots.includes(slot);
                  const isSelected = isCellSelected(table.tableId, slotIndex);
                  const isStart = isCellSelectionStart(table.tableId, slotIndex);
                  const isEnd = isCellSelectionEnd(table.tableId, slotIndex);
                  const canDrag = !isReserved;

                  return (
                    <td
                      key={slot}
                      className={cn(
                        'border p-2 sm:p-3 text-center min-w-[50px] sm:min-w-[65px] h-10 sm:h-12 transition-all duration-150 relative',
                        {
                          'bg-destructive/10 dark:bg-destructive/20 text-destructive/60': isReserved,
                          'cursor-not-allowed': isReserved,
                          'bg-emerald-500 text-white font-medium shadow-inner': isSelected && !isReserved,
                          'hover:bg-emerald-600': isSelected && !isReserved && !isMouseDown,
                          'cursor-pointer': canDrag,
                          'select-none': isMouseDown,
                          'rounded-l-md border-l-2 border-l-emerald-700': isStart && !isReserved,
                          'rounded-r-md border-r-2 border-r-emerald-700': isEnd && !isReserved,
                          'hover:bg-emerald-50 dark:hover:bg-emerald-950/30 hover:shadow-sm':
                            !isSelected && !isReserved && canDrag,
                          'bg-background dark:bg-background': !isSelected && !isReserved && canDrag,
                          'bg-emerald-400': isMouseDown && isSelected && !isReserved,
                        },
                      )}
                      style={{
                        cursor: canDrag ? (isMouseDown ? 'grabbing' : 'grab') : 'not-allowed',
                      }}
                      onMouseDown={() =>
                        canDrag && handleCellMouseDown(table.tableId, table.tableNumber, slotIndex, slot)
                      }
                      onMouseEnter={() =>
                        canDrag && handleCellMouseEnter(table.tableId, table.tableNumber, slotIndex, '')
                      }
                      aria-label={
                        isReserved
                          ? `${table.tableNumber} - ${formatTime12h(slot)} reservado`
                          : isSelected
                          ? `${table.tableNumber} - ${formatTime12h(slot)} seleccionado`
                          : `${table.tableNumber} - ${formatTime12h(slot)} disponible`
                      }
                      role="gridcell"
                      tabIndex={canDrag ? 0 : undefined}
                    >
                      {isReserved && (
                        <PinIcon className="w-4 h-4 sm:w-5 sm:h-5 fill-destructive text-destructive mx-auto" />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center gap-6 text-xs text-muted-foreground pt-2">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-emerald-500" />
          <span>Seleccionado</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-destructive/10 border border-destructive/20" />
          <span>Reservado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border bg-background" />
          <span>Disponible</span>
        </div>
      </div>
    </div>
  );
}