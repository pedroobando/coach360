/**
 * API Endpoint: Remove Reservation
 *
 * Este endpoint permite eliminar una reserva existente en el sistema.
 * Recibe el ID de la reserva y la elimina de la base de datos.
 *
 * @usage
 * DELETE /api/reservation/remove
 *
 * @headers
 * Authorization: Bearer {JWT_TOKEN}
 * Content-Type: application/json
 *
 * @body
 * {
 *   "id": "reservation_id"
 * }
 *
 * @responses
 * 200: {
 *   "success": true,
 *   "message": "Reserva eliminada exitosamente"
 * }
 *
 * 400: {
 *   "success": false,
 *   "message": "ID de reserva es requerido"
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
 * curl -X DELETE http://localhost:3000/api/reservation/remove \
 *   -H "Authorization: Bearer jwt_token_aqui" \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "id": "reservation_id"
 *   }'
 *
 * @note
 * Este endpoint requiere autenticación con un token JWT válido.
 * La eliminación de la reserva implica la eliminación de la misma y sus relaciones.
 */

import { NextRequest } from 'next/server';
import { delReservation } from '@/actions/reservation/del-reservation';
import { authenticateWithJWT } from '@/lib/validate-jwt';

interface RequestBody {
  id: string;
}

export async function DELETE(request: NextRequest) {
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

    // Llamar a la función del server action para eliminar la reserva
    const result = await delReservation(body.id);

    if (result) {
      return Response.json(
        {
          success: true,
          message: 'Reserva eliminada exitosamente',
        },
        { status: 200 },
      );
    } else {
      return Response.json(
        {
          success: false,
          message: 'Error al eliminar la reserva',
        },
        { status: 500 },
      );
    }
  } catch (error: unknown) {
    console.error('Error eliminando la reserva:', error);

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