'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { getPlaceAll } from '@/actions/place/get-place';
import { getDailyTableAvailability, ITableAvailability } from '@/actions/reservation/get-daily-table-availability';
import { IPlace } from '@/interfaces';
import { SelectionRange, MultiSelectionRange } from '../components/availability-table';

// Configuración de horarios
const HORARIO_DESDE = 6; // 6:00
const HORARIO_HASTA = 23; // 23:00

// Generar slots de tiempo de 30 minutos
const generateTimeSlots = (from: number, to: number): string[] => {
  const slots: string[] = [];
  for (let hour = from; hour <= to; hour++) {
    const hourStr = hour.toString().padStart(2, '0');
    slots.push(`${hourStr}:00`);
    // slots.push(`${hourStr}:30`);
  }
  return slots;
};

const TIME_SLOTS = generateTimeSlots(HORARIO_DESDE, HORARIO_HASTA);

export interface UseFastReservationGridReturn {
  selectedDate: Date;
  selectedPlace: string;
  places: IPlace[];
  searchTriggered: boolean;
  reservationDialogOpen: boolean;
  currentSelection: SelectionRange | MultiSelectionRange | null;
  availability: ITableAvailability[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  TIME_SLOTS: string[];
  handleSearch: () => void;
  handleDateChange: (date: Date | undefined) => void;
  handlePlaceChange: (value: string) => void;
  handleSelectionChange: (selection: SelectionRange | MultiSelectionRange | null) => void;
  handleReserve: () => void;
  handleDialogClose: () => void;
  getSelectionData: () => {
    tableIds: string[];
    tableNumbers: string[];
    date: string;
    startTime: string;
    endTime: string;
    durationInHours: number;
  } | null;
  refetch: () => void;
}

export const useFastReservationGrid = (): UseFastReservationGridReturn => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedPlace, setSelectedPlace] = useState<string>('all');
  const [places, setPlaces] = useState<IPlace[]>([]);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [reservationDialogOpen, setReservationDialogOpen] = useState(false);
  const [currentSelection, setCurrentSelection] = useState<SelectionRange | MultiSelectionRange | null>(null);

  // Cargar places al montar el componente
  useEffect(() => {
    const loadPlaces = async () => {
      try {
        const placesData = await getPlaceAll();
        setPlaces(placesData);
      } catch (error) {
        console.error('Error al cargar lugares:', error);
      }
    };
    loadPlaces();
  }, []);

  // Query para obtener disponibilidad
  const {
    data: availability,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['availability', format(selectedDate, 'yyyy-MM-dd'), selectedPlace],
    queryFn: async () => {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      const placeIds = selectedPlace === 'all' ? [] : [selectedPlace];
      return await getDailyTableAvailability({ date: dateStr, placeIds });
    },
    enabled: searchTriggered, // Solo ejecutar cuando se presione buscar
  });

  const handleSearch = () => {
    setSearchTriggered(true);
    refetch();
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      // Validar que la fecha no sea anterior a hoy
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const selectedDateOnly = new Date(date);
      selectedDateOnly.setHours(0, 0, 0, 0);

      if (selectedDateOnly < today) {
        // Podríamos mostrar un toast de error aquí, pero por ahora solo prevenimos la selección
        return;
      }

      setSelectedDate(date);
      setSearchTriggered(false); // Resetear el trigger al cambiar la fecha
    }
  };

  const handlePlaceChange = (value: string) => {
    setSelectedPlace(value);
    setSearchTriggered(false); // Resetear el trigger al cambiar el lugar
    };

  const handleSelectionChange = (selection: SelectionRange | MultiSelectionRange | null) => {
    setCurrentSelection(selection);
  };

  const handleReserve = () => {
    if (currentSelection) {
      setReservationDialogOpen(true);
    }
  };

  const handleDialogClose = () => {
    setReservationDialogOpen(false);
  };

  const getSelectionData = () => {
    if (!currentSelection) return null;

    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    
    if ('selections' in currentSelection) {
      // MultiSelectionRange
      return {
        tableIds: currentSelection.selections.map((sel: SelectionRange) => sel.tableId),
        tableNumbers: currentSelection.selections.map((sel: SelectionRange) => sel.tableNumber),
        date: dateStr,
        startTime: currentSelection.globalStartTime,
        endTime: currentSelection.globalEndTime,
        durationInHours: currentSelection.globalEndTimeIndex - currentSelection.globalStartTimeIndex + 1,
      };
    } else {
      // SelectionRange
      return {
        tableIds: [currentSelection.tableId],
        tableNumbers: [currentSelection.tableNumber],
        date: dateStr,
        startTime: currentSelection.startTime,
        endTime: currentSelection.endTime,
        durationInHours: currentSelection.durationInHours,
      };
    }
  };

  return {
    selectedDate,
    selectedPlace,
    places,
    searchTriggered,
    reservationDialogOpen,
    currentSelection,
    availability: availability || [],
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
  };
};