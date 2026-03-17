'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface PaymentModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  amount?: number;
  onConfirm?: () => void;
}

export function PaymentModal({
  open,
  onOpenChange,
  amount = 0,
  onConfirm,
}: PaymentModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Confirmar Pago</DialogTitle>
          <DialogDescription>
            Estás a punto de realizar un pago de ${amount.toFixed(2)} USD.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => onOpenChange?.(false)}>
            Cancelar
          </Button>
          <Button onClick={onConfirm}>Confirmar Pago</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
