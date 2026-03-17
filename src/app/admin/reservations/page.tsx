import { getServerSession } from '@/lib/get-session';
import { ReservationsDataTable } from './components/reservations-data-table';
import { redirect } from 'next/navigation';

interface Props {
  searchParams: Promise<{ page?: string; take?: string }>;
}

export default async function ReservationsPage({ searchParams }: Props) {
  const session = await getServerSession();
  const user = session?.user;
  if (!user) redirect('/auth/login?redirect=/admin/reservations');

  const page = (await searchParams).page ? parseInt((await searchParams).page ?? '1') : 1;
  const take = (await searchParams).take ? parseInt((await searchParams).take ?? '12') : 12;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="bg-background rounded-lg border p-4">
        <h1 className="text-2xl font-bold mb-4">Gestión de Reservaciones</h1>
        <ReservationsDataTable page={page} take={take} userId={user.id} />
      </div>
    </div>
  );
}
