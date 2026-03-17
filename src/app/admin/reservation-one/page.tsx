import { FastReservationGrid } from './components/fast-reservation-grid';

export default async function FastPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="bg-background rounded-lg border p-4">
        <h1 className="text-2xl font-bold mb-4">Reservas Rápidas</h1>
        <FastReservationGrid />
      </div>
    </div>
  );
}
