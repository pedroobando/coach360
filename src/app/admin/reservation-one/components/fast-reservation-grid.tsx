'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { CalendarIcon, Search } from 'lucide-react';
import { AvailabilityTable } from './availability-table';
import { ReservationDialog } from './reservation-dialog';
import { useFastReservationGrid } from '../hooks/use-fast-reservation-grid';

export function FastReservationGrid() {
  const {
    selectedDate,
    selectedPlace,
    places,
    searchTriggered,
    reservationDialogOpen,
    currentSelection,
    availability,
    isLoading,
    isError,
    error,
    TIME_SLOTS,
    handleSearch,
    handleDateChange,
    handlePlaceChange,
    handleSelectionChange,
    handleReserve,
    handleDialogClose,
    getSelectionData,
    refetch,
  } = useFastReservationGrid();

  return (
    <div className="space-y-6">
      {/* Controls Card */}
      <Card>
        <CardHeader>
          <CardTitle>Seleccionar Fecha y Lugar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 items-end">
            {/* Date Picker */}
            <div className="space-y-2 w-full sm:w-auto flex-1 sm:flex-none">
              <Label>Fecha</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full sm:w-[200px] justify-start text-left font-normal',
                      !selectedDate && 'text-muted-foreground',
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, 'PPP', { locale: es }) : 'Seleccionar fecha'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={selectedDate} onSelect={handleDateChange} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            {/* Place Selector */}
            <div className="space-y-2 w-full sm:w-auto flex-1 sm:flex-none">
              <Label>Lugar</Label>
              <Select value={selectedPlace} onValueChange={handlePlaceChange}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Seleccionar lugar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las mesas</SelectItem>
                  {places.map((place) => (
                    <SelectItem key={place.id} value={place.id}>
                      {place.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <div className="space-y-2">
              <Label className="invisible">Buscar</Label>
              <Button onClick={handleSearch} className="w-full sm:w-auto">
                <Search className="mr-2 h-4 w-4" />
                Buscar Disponibilidad
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Availability Table */}
      {searchTriggered && (
        <Card className="pt-3">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>
                Disponibilidad para {format(selectedDate, 'PPP', { locale: es })}
                {selectedPlace !== 'all' && (
                  <span className="text-sm font-normal text-muted-foreground ml-2">
                    - {places.find((p) => p.id === selectedPlace)?.name}
                  </span>
                )}
              </span>
              {currentSelection && (
                <div className="">
                  <Button onClick={handleReserve} className="bg-emerald-600 hover:bg-emerald-700">
                    Reservar Mesas Seleccionadas
                  </Button>
                </div>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isError ? (
              <div className="text-destructive">Error: {error?.message}</div>
            ) : (
              <div className="space-y-4">
                <AvailabilityTable
                  availability={availability}
                  timeSlots={TIME_SLOTS}
                  isLoading={isLoading}
                  selectedDate={selectedDate}
                  onSelectionChange={handleSelectionChange}
                />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {getSelectionData() && (
        <ReservationDialog
          open={reservationDialogOpen}
          onOpenChange={handleDialogClose}
          selectionData={getSelectionData()!}
          onReservationSuccess={refetch}
        />
      )}
    </div>
  );
}
