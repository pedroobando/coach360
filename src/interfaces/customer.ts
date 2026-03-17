export interface ICustomer {
  id: string;
  name: string;
  dni: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  vip: boolean;
  createdAt: Date;
  updatedAt: Date;
}
