/**
 * API Endpoint: Available Tables for Reservation
 *
 * Este endpoint permite obtener las mesas disponibles para una reserva específica.
 *
 * @usage
 * POST /api/reservation/available
 *
 * @headers
 * Authorization: Bearer {JWT_TOKEN}
 * Content-Type: application/json
 *
 * @body
 * {
 *   "numberOfPeople": 4,
 *   "reservationDate": "2023-12-25",
 *   "reservationTime": "19:30",
 *   "estimatedDuration": 120 (opcional, en minutos, por defecto 120)
 * }
 *
 * @responses
 * 200: {
 *   "success": true,
 *   "data": [
 *     {
 *       "id": "table_id",
 *       "number": 1,
 *       "capacity": 4,
 *       "location": "main_dining",
 *       "available": true
 *     }
 *   ],
 *   "count": 3,
 *   "totalCapacity": 12,
 *   "requestedCapacity": 4,
 *   "hasSufficientCapacity": true,
 *   "message": "Esta respuesta incluye todas las mesas disponibles. El cliente puede elegir el área o lugar donde desea la mesa."
 * }
 *
 * 400: {
 *   "success": false,
 *   "message": "Número de personas inválido. Debe ser un número positivo." |
 *              "Fecha de reserva es requerida (reservationDate)." |
 *              "Fecha de reserva inválida." |
 *              "Hora de reserva es requerida (reservationTime)." |
 *              "Formato de hora inválido. Use HH:MM."
 * }
 *
 * 401: {
 *   "success": false,
 *   "message": "Token de autorización inválido o ausente."
 * }
 *
 * 500: {
 *   "success": false,
 *   "message": "Error interno del servidor: [mensaje de error]"
 * }
 *
 * @example
 * curl -X POST http://localhost:3000/api/reservation/available \
 *   -H "Authorization: Bearer jwt_token_aqui" \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "numberOfPeople": 4,
 *     "reservationDate": "2023-12-25",
 *     "reservationTime": "19:30",
 *     "estimatedDuration": 120
 *   }'
 *
 * @note
 * Este endpoint requiere autenticación con un token JWT válido.
 * Es especialmente útil para integraciones externas como n8n
 * que necesitan verificar disponibilidad de mesas.
 */

import { NextRequest } from 'next/server';
import { getAvailableTables } from '@/actions/reservation/get-available-tables';
import { authenticateWithJWT } from '@/lib/validate-jwt';
import dayjs from 'dayjs';
import { convertToMinutes } from '@/utils';

interface RequestBody {
  numberOfPeople: number;
  reservationDate: string;
  reservationTime: string;
  estimatedDuration?: number;
}

export async function POST(request: NextRequest) {
  // Verificar la autenticación con JWT
  const authResult = await authenticateWithJWT(request);

  if (!authResult.success) {
    return Response.json(
      {
        success: false,
        message: authResult.message,
      },
      { status: authResult.status },
    );
  }

  try {
    // Leer el body de la petición
    const body: RequestBody = await request.json();

    const numberOfPeople = body.numberOfPeople ? parseInt(String(body.numberOfPeople)) : 1;
    const reservationDateString = body.reservationDate;
    const reservationTimeString = body.reservationTime;
    const estimatedDurationParam = body.estimatedDuration;

    // Validar número de personas
    if (isNaN(numberOfPeople) || numberOfPeople <= 0) {
      return Response.json(
        {
          success: false,
          message: 'Número de personas inválido. Debe ser un número positivo.',
        },
        { status: 400 },
      );
    }

    // Validar y parsear la fecha
    if (!reservationDateString) {
      return Response.json(
        {
          success: false,
          message: 'Fecha de reserva es requerida (reservationDate).',
        },
        { status: 400 },
      );
    }
    const reservationDate = dayjs(reservationDateString, 'YYYY-MM-DD', true);
    if (!reservationDate.isValid()) {
      return Response.json(
        {
          success: false,
          message: 'Fecha de reserva inválida.',
        },
        { status: 400 },
      );
    }

    // Validar y parsear la hora
    if (!reservationTimeString) {
      return Response.json(
        {
          success: false,
          message: 'Hora de reserva es requerida (reservationTime).',
        },
        { status: 400 },
      );
    }
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(reservationTimeString)) {
      return Response.json(
        {
          success: false,
          message: 'Formato de hora inválido. Use HH:MM (por ejemplo, 09:30 o 9:30).',
        },
        { status: 400 },
      );
    }

    // Combinar la fecha y hora en un solo objeto Date en la zona horaria local
    const reservationDateTime = dayjs(`${reservationDateString}T${reservationTimeString}:00`);

    // Validar que la fecha combinada sea válida
    if (!reservationDateTime.isValid()) {
      return Response.json(
        {
          success: false,
          message: 'Fecha y hora de reserva inválidas.',
        },
        { status: 400 },
      );
    }

    // Parsear duración estimada (opcional) - ahora acepta formatos como '2h', '1d', '300min', '150m'
    let estimatedDuration = 120; // valor por defecto
    if (estimatedDurationParam !== undefined) {
      if (typeof estimatedDurationParam === 'string') {
        estimatedDuration = convertToMinutes(estimatedDurationParam);
      } else {
        // Si es un número, convertirlo a minutos (aunque ya debería estar en minutos)
        estimatedDuration = convertToMinutes(estimatedDurationParam);
      }
    }

    // Llamar a la función para obtener mesas disponibles
    // Nota: Esta función ahora devuelve todas las mesas disponibles
    // para que el cliente pueda elegir el área o lugar donde desea la mesa
    const availableTables = await getAvailableTables(numberOfPeople, reservationDateTime.toDate(), estimatedDuration);

    // Calcular la capacidad total disponible
    const totalCapacity = availableTables.reduce((sum, table) => sum + table.capacity, 0);

    return Response.json(
      {
        success: true,
        data: availableTables,
        count: availableTables.length,
        totalCapacity: totalCapacity,
        requestedCapacity: numberOfPeople,
        hasSufficientCapacity: totalCapacity >= numberOfPeople,
        reservationDateTime: reservationDateTime.toISOString(),
        localReservationDateTime: reservationDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        // Mensaje informativo sobre el nuevo comportamiento
        message: "Esta respuesta incluye todas las mesas disponibles. El cliente puede elegir el área o lugar donde desea la mesa.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error('Error en get-available-tables API:', error);

    const errorMessage = error instanceof Error ? error.message : String(error);
    return Response.json(
      {
        success: false,
        message: `Error interno del servidor: ${errorMessage}`,
      },
      { status: 500 },
    );
  }
}