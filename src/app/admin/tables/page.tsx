import { TablesDataTable } from './components/tables-data-table';

interface Props {
  searchParams: Promise<{ page?: string; take?: string }>;
}

export default async function TablesPage({ searchParams }: Props) {
  const page = (await searchParams).page ? parseInt((await searchParams).page ?? '1') : 1;
  const take = (await searchParams).take ? parseInt((await searchParams).take ?? '12') : 12;
  return (
    <div className="flex flex-1 flex-col">
      <TablesDataTable onlyActive={false} page={page} take={take} />
    </div>
  );
}
