/**
 * API Endpoint: Create Reservation
 *
 * Este endpoint permite crear una nueva reserva de mesa en el sistema.
 * Recibe los datos de la reserva y la crea en la base de datos.
 *
 * @usage
 * POST /api/reservation
 *
 * @headers
 * Authorization: Bearer {JWT_TOKEN}
 * Content-Type: application/json
 *
 * @body
 * {
 *   "customerId": "customer_id",
 *   "reservationDate": "2023-12-25",
 *   "reservationTime": "19:30",
 *   "numberOfPeople": 4,
 *   "specialRequests": "Mesa junto a la ventana",
 *   "status": "confirmed", // Opcional, valor por defecto: confirmed (valores válidos: confirmed, cancelled, completed, no-show)
 *   "estimatedDuration": 120,
 *   "tableId": ["table_id_1", "table_id_2"]
 * }
 *
 * @responses
 * 201: {
 *   "success": true,
 *   "message": "Reserva creada exitosamente",
 *   "reservation": {
 *     "id": "reservation_id",
 *     "customerId": "customer_id",
 *     "reservationDateTime": "2023-12-25T19:30:00.000Z",
 *     "numberOfPeople": 4,
 *     "specialRequests": "Mesa junto a la ventana",
 *     "status": "pending",
 *     "estimatedDuration": 120,
 *     "createdAt": "2023-12-25T00:00:00.000Z",
 *     "updatedAt": "2023-12-25T00:00:00.000Z"
 *   }
 * }
 *
 * 400: {
 *   "success": false,
 *   "message": "Faltan campos requeridos: customerId, reservationDate, reservationTime, numberOfPeople, tableId, estimatedDuration"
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
 * curl -X POST http://localhost:3000/api/reservation \
 *   -H "Authorization: Bearer jwt_token_aqui" \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "customerId": "customer_id",
 *     "reservationDate": "2023-12-25",
 *     "reservationTime": "19:30",
 *     "numberOfPeople": 4,
 *     "specialRequests": "Mesa junto a la ventana",
 *     "status": "confirmed",
 *     "estimatedDuration": 120,
 *     "tableId": ["table_id_1", "table_id_2"]
 *   }'
 *
 * @note
 * Este endpoint requiere autenticación con un token JWT válido.
 * El campo tableId es un array de IDs de mesas que se van a reservar.
 */

import { NextRequest } from 'next/server';
import { IReservation } from '@/interfaces';
import { insReservation } from '@/actions/reservation/ins-reservation';
import { chqAvailableTablesId } from '@/actions/reservation/chq-available-tablesId';
import { authenticateWithJWT } from '@/lib/validate-jwt';
import dayjs from 'dayjs';
import { convertToMinutes, isValidUUID } from '@/utils';

interface RequestBody {
  customerId: string;
  reservationDate: string | Date;
  reservationTime: string | Date;
  numberOfPeople: number;
  specialRequests?: string | null;
  status?: string;
  estimatedDuration: number | string;
  tableId: string[];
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

    // Validar campos requeridos (excluyendo status que es opcional)
    const requiredFields = ['customerId', 'reservationDate', 'reservationTime', 'numberOfPeople', 'tableId', 'estimatedDuration'];
    const missingFields = requiredFields.filter((field) => !body[field as keyof RequestBody]);

    if (missingFields.length > 0) {
      return Response.json(
        {
          success: false,
          message: `Faltan campos requeridos: ${missingFields.join(', ')}`,
        },
        { status: 400 },
      );
    }

    // Validar que tableId sea un array no vacío
    if (!Array.isArray(body.tableId) || body.tableId.length === 0) {
      return Response.json(
        {
          success: false,
          message: 'tableId debe ser un array no vacío de IDs de mesas',
        },
        { status: 400 },
      );
    }

    // Validar que customerId sea un UUID válido
    if (!isValidUUID(body.customerId)) {
      return Response.json(
        {
          success: false,
          message: 'customerId no es un UUID válido',
        },
        { status: 400 },
      );
    }

    // Validar que todos los IDs de mesas en tableId sean UUIDs válidos
    const invalidTableIds = body.tableId.filter(id => !isValidUUID(id));
    if (invalidTableIds.length > 0) {
      return Response.json(
        {
          success: false,
          message: `Los siguientes IDs de mesas no son UUIDs válidos: ${invalidTableIds.join(', ')}`,
        },
        { status: 400 },
      );
    }

    // Validar que numberOfPeople sea un número positivo
    if (typeof body.numberOfPeople !== 'number' || body.numberOfPeople <= 0) {
      return Response.json(
        {
          success: false,
          message: 'numberOfPeople debe ser un número positivo',
        },
        { status: 400 },
      );
    }

    // Validar que estimatedDuration sea un valor positivo - ahora acepta formatos como '2h', '1d', '300min', '150m'
    try {
      if (typeof body.estimatedDuration === 'string') {
        convertToMinutes(body.estimatedDuration);
      } else if (typeof body.estimatedDuration === 'number') {
        if (body.estimatedDuration <= 0) {
          throw new Error('El valor numérico de estimatedDuration debe ser positivo');
        }
      }
    } catch (error) {
      return Response.json(
        {
          success: false,
          message: 'estimatedDuration debe ser un número positivo o una cadena válida (ej: \'2h\', \'1d\', \'300min\')',
        },
        { status: 400 },
      );
    }

    // Validar y parsear la fecha
    if (!body.reservationDate) {
      return Response.json(
        {
          success: false,
          message: 'Fecha de reserva es requerida (reservationDate).',
        },
        { status: 400 },
      );
    }
    const reservationDate = dayjs(body.reservationDate as string, 'YYYY-MM-DD', true);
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
    if (!body.reservationTime) {
      return Response.json(
        {
          success: false,
          message: 'Hora de reserva es requerida (reservationTime).',
        },
        { status: 400 },
      );
    }
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(body.reservationTime as string)) {
      return Response.json(
        {
          success: false,
          message: 'Formato de hora inválido. Use HH:MM (por ejemplo, 09:30 o 9:30).',
        },
        { status: 400 },
      );
    }

    // Combinar la fecha y hora en un solo objeto Date en la zona horaria local
    const reservationDateTime = dayjs(`${body.reservationDate}T${body.reservationTime}:00`);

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

    // Parsear duración estimada - ahora acepta formatos como '2h', '1d', '300min', '150m'
    let estimatedDuration: number;
    if (typeof body.estimatedDuration === 'string') {
      estimatedDuration = convertToMinutes(body.estimatedDuration);
    } else {
      // Si es un número, convertirlo a minutos (aunque ya debería estar en minutos)
      estimatedDuration = convertToMinutes(body.estimatedDuration);
    }

    // Validar el estado de la reserva
    const validStatuses = ['confirmed', 'cancelled', 'completed', 'no-show'];
    let status = body.status;

    if (status !== undefined && !validStatuses.includes(status)) {
      return Response.json(
        {
          success: false,
          message: `Estado no válido. Los estados válidos son: ${validStatuses.join(', ')}`,
        },
        { status: 400 },
      );
    }

    // Si no se proporciona un estado, usar el valor por defecto
    if (!status) {
      status = 'confirmed';
    }

    // Crear el objeto de reserva con los tipos correctos
    const reservationData: IReservation = {
      id: '', // Se generará en la base de datos
      customerId: body.customerId,
      reservationDateTime: new Date(`${body.reservationDate}T${body.reservationTime}:00`),
      numberOfPeople: body.numberOfPeople,
      specialRequests: body.specialRequests || null,
      status,
      estimatedDuration: estimatedDuration,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Verificar la disponibilidad de las mesas solicitadas
    const availabilityCheck = await chqAvailableTablesId({
      reservationDate: body.reservationDate as string,
      reservationTime: body.reservationTime as string,
      estimatedDuration: estimatedDuration,
      tablesId: body.tableId,
    });

    if (!availabilityCheck.available) {
      return Response.json(
        {
          success: false,
          message: `Las siguientes mesas no están disponibles para la fecha y hora solicitadas: ${availabilityCheck.unavailableTables.join(', ')}`,
        },
        { status: 400 },
      );
    }

    // Llamar al server action para crear la reserva
    const reservation = await insReservation(reservationData, body.tableId);

    return Response.json(
      {
        success: true,
        message: 'Reserva creada exitosamente',
        reservation,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    console.error('Error creando la reserva:', error);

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
