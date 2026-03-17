/**
 * API Endpoint: Change Reservation Status
 *
 * Este endpoint permite cambiar el estado de una reserva existente en el sistema.
 * Recibe el ID de la reserva y el nuevo estado deseado.
 *
 * @usage
 * PUT /api/reservation/changestatus
 *
 * @headers
 * Authorization: Bearer {JWT_TOKEN}
 * Content-Type: application/json
 *
 * @body
 * {
 *   "id": "reservation_id",
 *   "status": "confirmed" | "cancelled" | "completed" | "no-show"
 * }
 *
 * @responses
 * 200: {
 *   "success": true,
 *   "message": "Estado de la reserva actualizado exitosamente",
 *   "reservation": {
 *     "id": "reservation_id",
 *     "status": "confirmed",
 *     "updatedAt": "2023-12-25T00:00:00.000Z"
 *   }
 * }
 *
 * 400: {
 *   "success": false,
 *   "message": "ID de reserva es requerido" | "Estado de reserva es requerido" | "Estado no válido"
 * }
 *
 * 401: {
 *   "success": false,
 *   "message": "Token de autorización inválido o ausente."
 * }
 *
 * 404: {
 *   "success": false,
 *   "message": "La reserva no existe"
 * }
 *
 * 500: {
 *   "success": false,
 *   "message": "Error interno del servidor: [mensaje de error]"
 * }
 *
 * @example
 * curl -X PUT http://localhost:3000/api/reservation/changestatus \
 *   -H "Authorization: Bearer jwt_token_aqui" \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "id": "reservation_id",
 *     "status": "completed"
 *   }'
 *
 * @note
 * Este endpoint requiere autenticación con un token JWT válido.
 * Los estados válidos son: confirmed, cancelled, completed, no-show
 */

import { NextRequest } from 'next/server';
import { authenticateWithJWT } from '@/lib/validate-jwt';
import { getReservationbyId } from '@/actions/reservation/get-reservation';
import { db, eq } from '@/db';
import { reservations as reservationSchema } from '@/db/schema/reservations.schema';

interface RequestBody {
  id: string;
  status: string;
}

// Estados válidos para una reserva
const VALID_STATUSES = ['confirmed', 'cancelled', 'completed', 'no-show'];

export async function PUT(request: NextRequest) {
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

    // Validar que se haya proporcionado el ID de la reserva
    if (!body.id) {
      return Response.json(
        {
          success: false,
          message: 'ID de reserva es requerido',
        },
        { status: 400 },
      );
    }

    // Validar que se haya proporcionado el nuevo estado
    if (!body.status) {
      return Response.json(
        {
          success: false,
          message: 'Estado de reserva es requerido',
        },
        { status: 400 },
      );
    }

    // Validar que el estado sea uno de los valores permitidos
    if (!VALID_STATUSES.includes(body.status)) {
      return Response.json(
        {
          success: false,
          message: `Estado no válido. Los estados válidos son: ${VALID_STATUSES.join(', ')}`,
        },
        { status: 400 },
      );
    }

    // Verificar que la reserva exista
    let existingReservation;
    try {
      existingReservation = await getReservationbyId(body.id);
    } catch (error) {
      return Response.json(
        {
          success: false,
          message: 'La reserva no existe',
        },
        { status: 404 },
      );
    }

    // Actualizar el estado de la reserva
    try {
      const updatedReservation = await db
        .update(reservationSchema)
        .set({ status: body.status, updatedAt: new Date() })
        .where(eq(reservationSchema.id, body.id))
        .returning();

      if (!updatedReservation || updatedReservation.length === 0) {
        return Response.json(
          {
            success: false,
            message: 'Error al actualizar el estado de la reserva',
          },
          { status: 500 },
        );
      }

      return Response.json(
        {
          success: true,
          message: 'Estado de la reserva actualizado exitosamente',
          reservation: {
            id: updatedReservation[0].id,
            status: updatedReservation[0].status,
            updatedAt: updatedReservation[0].updatedAt,
          },
        },
        { status: 200 },
      );
    } catch (error) {
      return Response.json(
        {
          success: false,
          message: 'Error al actualizar el estado de la reserva',
        },
        { status: 500 },
      );
    }
  } catch (error: unknown) {
    console.error('Error cambiando el estado de la reserva:', error);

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