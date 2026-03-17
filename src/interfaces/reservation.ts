import { ICustomer } from './customer';
import { IPayment } from './payment';
import { ITable } from './table';

export interface IReservation {
  id: string;
  customerId: string;
  reservationDateTime: Date;
  numberOfPeople: number;
  specialRequests?: string | null;
  status: string;
  estimatedDuration: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReservation_DTOGet {
  id: string;
  customerId: string;
  customerName: string;
  phone: string | null;
  dni: string;
  reservationDateTime: Date;
  numberOfPeople: number;
  specialRequests: string | null;
  status: string;
  estimatedDuration: number;
  tableId: string[];
  createdAt: Date;
  updatedAt: Date;
}



export interface IReservationPayment {
  id: string;
  paymentId: string;
  reservationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReservationPaymentDetail extends IReservationPayment {
  paymentMethodId: string;
  paymentMethodName: string;
  paymentMethodBank: string;
  amount: number;
  paymentDate: Date;
  referenceNumber: string;
  confirmed: boolean;
  confirmedAt: Date;
}

export interface IReservationPayment_DTOIns {
  paymentId: string;
  reservationId: string;
}

export interface IReservationPayment_DTOUpd extends IReservationPayment_DTOIns {
  id: string;
}

export interface IReservationWithDetails extends IReservation {
  customer: ICustomer;
  tables: ITable[];
  payments: IPayment[];
}

export interface ITableAvailability {
  tableId: string;
  tableNumber: string;
  capacity: number;
  placeName: string;
  reservedSlots: string[];
}


