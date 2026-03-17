import { NextRequest } from 'next/server';

const TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
  '22:00', '22:30', '23:00'
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date');
  const tableIds = searchParams.get('tableIds')?.split(',') || [];

  if (!date || tableIds.length === 0) {
    return Response.json(
      { success: false, message: 'Faltan parámetros date o tableIds' },
      { status: 400 }
    );
  }

  // Simular disponibilidad: 30% de slots aleatoriamente marcados como reservados
  const availability = tableIds.map(tableId => {
    const reservedSlots: string[] = [];

    TIME_SLOTS.forEach(slot => {
      if (Math.random() < 0.3) { // 30% chance
        reservedSlots.push(slot);
      }
    });

    return {
      tableId,
      reservedSlots
    };
  });

  return Response.json(availability, { status: 200 });
}