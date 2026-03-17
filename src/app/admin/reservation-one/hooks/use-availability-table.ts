'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ITableAvailability } from '@/interfaces';

export interface SelectionRange {
  tableId: string;
  tableNumber: string;
  startTimeIndex: number;
  endTimeIndex: number;
  startTime: string;
  endTime: string;
  durationInHours: number;
}

export interface MultiSelectionRange {
  selections: SelectionRange[];
  globalStartTimeIndex: number;
  globalEndTimeIndex: number;
  globalStartTime: string;
  globalEndTime: string;
}

export interface UseAvailabilityTableReturn {
  selectedRange: SelectionRange | null;
  multiSelection: MultiSelectionRange | null;
  isMouseDown: boolean;
  isCtrlPressed: boolean;
  handleCellMouseDown: (tableId: string, tableNumber: string, timeIndex: number, timeSlot: string) => void;
  handleCellMouseEnter: (tableId: string, tableNumber: string, timeIndex: number, timeSlot: string) => void;
  handleMouseUp: () => void;
  clearSelection: () => void;
  isCellSelected: (tableId: string, timeIndex: number) => boolean;
  isCellSelectionStart: (tableId: string, timeIndex: number) => boolean;
  isCellSelectionEnd: (tableId: string, timeIndex: number) => boolean;
}

export const useAvailabilityTable = (
  timeSlots: string[],
  onSelectionChange?: (selection: SelectionRange | MultiSelectionRange | null) => void
): UseAvailabilityTableReturn => {
  const isDragging = useRef(false);
  const selectionStart = useRef<{ tableId: string; timeIndex: number } | null>(null);
  const [selectedRange, setSelectedRange] = useState<SelectionRange | null>(null);
  const [multiSelection, setMultiSelection] = useState<MultiSelectionRange | null>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isCtrlPressed, setIsCtrlPressed] = useState(false);

  const handleCellMouseDown = useCallback(
    (tableId: string, tableNumber: string, timeIndex: number, timeSlot: string) => {
      if (isCtrlPressed) {
        if (multiSelection) {
          const existingSelectionIndex = multiSelection.selections.findIndex((sel) => sel.tableId === tableId);

          if (existingSelectionIndex !== -1) {
            const updatedSelections = multiSelection.selections.filter((sel) => sel.tableId !== tableId);

            if (updatedSelections.length === 0) {
              setMultiSelection(null);
              onSelectionChange?.(null);
            } else {
              const newMultiSelection: MultiSelectionRange = {
                selections: updatedSelections,
                globalStartTimeIndex: multiSelection.globalStartTimeIndex,
                globalEndTimeIndex: multiSelection.globalEndTimeIndex,
                globalStartTime: multiSelection.globalStartTime,
                globalEndTime: multiSelection.globalEndTime,
              };
              setMultiSelection(newMultiSelection);
              onSelectionChange?.(newMultiSelection);
            }
            return;
          } else {
            const newSelection: SelectionRange = {
              tableId,
              tableNumber,
              startTimeIndex: multiSelection.globalStartTimeIndex,
              endTimeIndex: multiSelection.globalEndTimeIndex,
              startTime: multiSelection.globalStartTime,
              endTime: multiSelection.globalEndTime,
              durationInHours: multiSelection.globalEndTimeIndex - multiSelection.globalStartTimeIndex + 1,
            };

            const updatedSelections = [...multiSelection.selections, newSelection];
            const newMultiSelection: MultiSelectionRange = {
              selections: updatedSelections,
              globalStartTimeIndex: multiSelection.globalStartTimeIndex,
              globalEndTimeIndex: multiSelection.globalEndTimeIndex,
              globalStartTime: multiSelection.globalStartTime,
              globalEndTime: multiSelection.globalEndTime,
            };

            setMultiSelection(newMultiSelection);
            onSelectionChange?.(newMultiSelection);
            return;
          }
        } else if (selectedRange) {
          const newSelection: SelectionRange = {
            tableId,
            tableNumber,
            startTimeIndex: selectedRange.startTimeIndex,
            endTimeIndex: selectedRange.endTimeIndex,
            startTime: selectedRange.startTime,
            endTime: selectedRange.endTime,
            durationInHours: selectedRange.durationInHours,
          };

          const newMultiSelection: MultiSelectionRange = {
            selections: [selectedRange, newSelection],
            globalStartTimeIndex: selectedRange.startTimeIndex,
            globalEndTimeIndex: selectedRange.endTimeIndex,
            globalStartTime: selectedRange.startTime,
            globalEndTime: selectedRange.endTime,
          };

          setMultiSelection(newMultiSelection);
          setSelectedRange(null);
          onSelectionChange?.(newMultiSelection);
          return;
        } else {
          setIsMouseDown(true);
          isDragging.current = true;
          selectionStart.current = { tableId, timeIndex };

          const newSelection: SelectionRange = {
            tableId,
            tableNumber,
            startTimeIndex: timeIndex,
            endTimeIndex: timeIndex,
            startTime: timeSlot,
            endTime: timeSlot,
            durationInHours: 1,
          };

          setSelectedRange(newSelection);
          onSelectionChange?.(newSelection);
          return;
        }
      }

      if (selectedRange && selectedRange.tableId === tableId) {
        const clickedCellIndex = timeIndex;
        const minIndex = Math.min(selectedRange.startTimeIndex, selectedRange.endTimeIndex);
        const maxIndex = Math.max(selectedRange.startTimeIndex, selectedRange.endTimeIndex);

        if (clickedCellIndex >= minIndex && clickedCellIndex <= maxIndex) {
          setSelectedRange(null);
          setMultiSelection(null);
          onSelectionChange?.(null);
          return;
        }
      }

      setIsMouseDown(true);
      isDragging.current = true;
      selectionStart.current = { tableId, timeIndex };

      const newSelection: SelectionRange = {
        tableId,
        tableNumber,
        startTimeIndex: timeIndex,
        endTimeIndex: timeIndex,
        startTime: timeSlot,
        endTime: timeSlot,
        durationInHours: 1,
      };

      setSelectedRange(newSelection);
      setMultiSelection(null);
      onSelectionChange?.(newSelection);
    },
    [selectedRange, multiSelection, isCtrlPressed, onSelectionChange],
  );

  const handleCellMouseEnter = useCallback(
    (tableId: string, tableNumber: string, timeIndex: number, timeSlot: string) => {
      if (!isDragging.current || !selectionStart.current) return;

      if (isCtrlPressed) return;

      if (selectionStart.current.tableId !== tableId) return;

      const startIndex = selectionStart.current.timeIndex;
      const endIndex = timeIndex;

      const minIndex = Math.min(startIndex, endIndex);
      const maxIndex = Math.max(startIndex, endIndex);

      if (multiSelection) {
        const updatedSelections = multiSelection.selections.map((sel) => ({
          ...sel,
          startTimeIndex: minIndex,
          endTimeIndex: maxIndex,
          startTime: timeSlots[minIndex],
          endTime: timeSlots[maxIndex],
          durationInHours: maxIndex - minIndex + 1,
        }));

        const newMultiSelection: MultiSelectionRange = {
          selections: updatedSelections,
          globalStartTimeIndex: minIndex,
          globalEndTimeIndex: maxIndex,
          globalStartTime: timeSlots[minIndex],
          globalEndTime: timeSlots[maxIndex],
        };

        setMultiSelection(newMultiSelection);
        onSelectionChange?.(newMultiSelection);
      } else {
        const newSelection: SelectionRange = {
          tableId,
          tableNumber,
          startTimeIndex: minIndex,
          endTimeIndex: maxIndex,
          startTime: timeSlots[minIndex],
          endTime: timeSlots[maxIndex],
          durationInHours: maxIndex - minIndex + 1,
        };

        setSelectedRange(newSelection);
        onSelectionChange?.(newSelection);
      }
    },
    [timeSlots, onSelectionChange, multiSelection, isCtrlPressed],
  );

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
    selectionStart.current = null;
    setIsMouseDown(false);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedRange(null);
    setMultiSelection(null);
    onSelectionChange?.(null);
  }, [onSelectionChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') {
        setIsCtrlPressed(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') {
        setIsCtrlPressed(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseUp]);

  const isCellSelected = useCallback(
    (tableId: string, timeIndex: number) => {
      if (multiSelection) {
        const tableSelection = multiSelection.selections.find((sel) => sel.tableId === tableId);
        if (tableSelection) {
          return timeIndex >= tableSelection.startTimeIndex && timeIndex <= tableSelection.endTimeIndex;
        }
      }

      if (!selectedRange || selectedRange.tableId !== tableId) return false;
      return timeIndex >= selectedRange.startTimeIndex && timeIndex <= selectedRange.endTimeIndex;
    },
    [selectedRange, multiSelection],
  );

  const isCellSelectionStart = useCallback(
    (tableId: string, timeIndex: number) => {
      if (multiSelection) {
        const tableSelection = multiSelection.selections.find((sel) => sel.tableId === tableId);
        if (tableSelection) {
          return timeIndex === Math.min(tableSelection.startTimeIndex, tableSelection.endTimeIndex);
        }
      }

      if (!selectedRange || selectedRange.tableId !== tableId) return false;
      return timeIndex === Math.min(selectedRange.startTimeIndex, selectedRange.endTimeIndex);
    },
    [selectedRange, multiSelection],
  );

  const isCellSelectionEnd = useCallback(
    (tableId: string, timeIndex: number) => {
      if (multiSelection) {
        const tableSelection = multiSelection.selections.find((sel) => sel.tableId === tableId);
        if (tableSelection) {
          return timeIndex === Math.max(tableSelection.startTimeIndex, tableSelection.endTimeIndex);
        }
      }

      if (!selectedRange || selectedRange.tableId !== tableId) return false;
      return timeIndex === Math.max(selectedRange.startTimeIndex, selectedRange.endTimeIndex);
    },
    [selectedRange, multiSelection],
  );

  return {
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
  };
};