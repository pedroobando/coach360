import { getReservationbyId } from '@/actions/reservation/get-reservation';
import { getTablesByReservationId } from '@/actions/reservation/get-tables-by-ids';
import { ReservationForm } from './ui/reservation-form';
import { isValidUUID } from '@/utils/isValidUUID';
import { IReservation_DTOGet, IReservation } from '@/interfaces';
import dayjs from 'dayjs';

interface Props {
  params: Promise<{ id: string }>;
}

// Función para convertir de IReservation_DTOGet a IReservation
function convertToReservationFormat(getData: IReservation_DTOGet, tables: { id: string }[] = []): IReservation {
  return {
    id: getData.id,
    customerId: getData.customerId,
    reservationDateTime: getData.reservationDateTime,
    numberOfPeople: getData.numberOfPeople,
    specialRequests: getData.specialRequests || null,
    status: getData.status,
    estimatedDuration: getData.estimatedDuration,
    createdAt: getData.createdAt,
    updatedAt: getData.updatedAt,
  };
}

export default async function ReservationPage({ params }: Props) {
  const id = (await params).id;

  let initialData = null;

  // Si el id es 'new', entonces estamos creando una nueva reserva
  if (id !== 'new') {
    // Verificar si el ID es un UUID válido antes de intentar obtener la reserva
    if (isValidUUID(id)) {
      try {
        const rawData = await getReservationbyId(id);
        if (rawData) {
          const tables = await getTablesByReservationId(id);
          initialData = convertToReservationFormat(rawData, tables);
        }
      } catch (error) {
        // Si hay un error al obtener la reserva, se manejará en el componente
        console.error('Error al obtener la reserva:', error);
      }
    } else {
      // Si el ID no es válido, simplemente no cargamos datos iniciales
      console.warn(`ID no válido recibido: ${id}`);
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="bg-background rounded-lg border p-4">
        <h1 className="text-2xl font-bold mb-4">
          {initialData ? 'Editar Reserva' : 'Crear Reserva'}
        </h1>
        <ReservationForm initialData={initialData} />
      </div>
    </div>
  );
}