export interface IPayment {
  id: string;
  userId: string; // Usuario que realizó el pago
  paymentMethodId: string; // ID del método de pago
  amount: number;
  paymentDate: Date;
  referenceNumber?: string | null; // Número de referencia del pago
  confirmed: boolean; // Indica si el pago ha sido confirmado
  confirmedAt?: Date | null; // Fecha de confirmación
  paymentStatus: string; // 'pending', 'confirmed', 'failed', 'refunded'
  createdAt: Date;
  updatedAt: Date;
}

export interface IPaymentMethod {
  id: string;
  name: string; // pago movil, tarjeta de debito, etc.
  context: string | null; // detalles de la cuenta
  bank: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
