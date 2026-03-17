'use client';

import { useState, useEffect } from 'react';
import { getCustomerAll } from '@/actions/customer/get-customer';

export function useCustomers() {
  const [customerOptions, setCustomerOptions] = useState<{ value: string; label: string }[]>([]);

  // Cargar clientes al montar el componente
  useEffect(() => {
    const loadCustomers = async () => {
      try {
        const customerData = await getCustomerAll();

        // Crear opciones para el combobox: nombre (DNI)
        const options = [
          { value: '', label: 'Mostrar todos los clientes' }, // Opción para mostrar todos
          ...customerData.map(customer => ({
            value: customer.id,
            label: `${customer.name} (${customer.dni})`
          }))
        ];
        setCustomerOptions(options);
      } catch (error) {
        console.error('Error loading customers:', error);
      }
    };

    loadCustomers();
  }, []);

  return {
    customerOptions
  };
}