import { RecipesDataTable } from './components/recipes-data-table';

interface Props {
  searchParams: Promise<{ page?: string; take?: string }>;
}

export default async function RecipesPage({ searchParams }: Props) {
  const page = (await searchParams).page ? parseInt((await searchParams).page ?? '1') : 1;
  const take = (await searchParams).take ? parseInt((await searchParams).take ?? '12') : 12;

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="bg-background">
        <RecipesDataTable page={page} take={take} />
      </div>
    </div>
  );
}