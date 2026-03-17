import { PlacesDataTable } from './components/places-data-table';

interface Props {
  searchParams: Promise<{ page?: string; take?: string }>;
}

export default async function PlacesPage({ searchParams }: Props) {
  const page = (await searchParams).page ? parseInt((await searchParams).page ?? '1') : 1;
  const take = (await searchParams).take ? parseInt((await searchParams).take ?? '12') : 12;
  return (
    <div className="flex flex-1 flex-col ">
      <PlacesDataTable onlyActive={false} page={page} take={take} />
    </div>
  );
}
