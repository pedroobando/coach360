import { NextRequest } from 'next/server';
import { db } from '@/db';
import { tables } from '@/db/schema/tables.schema';
import { reservations } from '@/db/schema/reservations.schema';
import { reservationTables } from '@/db/schema/reservation-tables.schema';
import { eq, and, gte, lt } from 'drizzle-orm';
import { tryCatch } from '@/utils';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const startDate = searchParams.get('start');
  const endDate = searchParams.get('end');

  if (!startDate || !endDate) {
    return Response.json(
      { success: false, message: 'Faltan parámetros start y end' },
      { status: 400 }
    );
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  try {
    // Obtener todas las mesas activas
    const [tablesData, tablesError] = await tryCatch(
      db.select().from(tables).where(eq(tables.isActive, true))
    );

    if (tablesError || !tablesData) {
      throw new Error('Error obteniendo mesas');
    }

    // Obtener todas las reservas en el rango de fechas
    const [reservationsData, reservationsError] = await tryCatch(
      db.select({
        id: reservations.id,
        reservationDateTime: reservations.reservationDateTime,
        estimatedDuration: reservations.estimatedDuration,
        status: reservations.status,
        tableIds: reservationTables.tableId,
      })
      .from(reservations)
      .innerJoin(reservationTables, eq(reservations.id, reservationTables.reservationId))
      .where(and(
        gte(reservations.reservationDateTime, start),
        lt(reservations.reservationDateTime, end),
        eq(reservations.status, 'confirmed')
      ))
    );

    if (reservationsError) {
      throw new Error('Error obteniendo reservas');
    }

    const availability = [];

    // Generar slots por día y hora
    const currentDate = new Date(start);
    while (currentDate <= end) {
      const dateStr = currentDate.toISOString().split('T')[0];

      // Horas de operación: 12:00 a 22:00
      for (let hour = 12; hour <= 22; hour++) {
        const timeStr = `${hour.toString().padStart(2, '0')}:00`;
        const slotStart = new Date(`${dateStr}T${timeStr}:00`);
        const slotEnd = new Date(slotStart.getTime() + 60 * 60 * 1000); // 1 hora

        const tablesAvailability = tablesData.map(table => {
          // Verificar si la mesa está reservada en este slot
          const isReserved = reservationsData.some(reservation => {
            if (reservation.tableIds !== table.id) return false;

            const reservationStart = new Date(reservation.reservationDateTime);
            const reservationEnd = new Date(reservationStart.getTime() + reservation.estimatedDuration * 60 * 1000);

            // Verificar overlap
            return reservationStart < slotEnd && reservationEnd > slotStart;
          });

          return {
            tableId: table.id,
            tableNumber: table.number,
            capacity: table.capacity,
            isAvailable: !isReserved,
          };
        });

        availability.push({
          date: dateStr,
          time: timeStr,
          tables: tablesAvailability,
        });
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    return Response.json(availability, { status: 200 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json(
      { success: false, message: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}