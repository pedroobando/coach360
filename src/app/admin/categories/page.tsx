import { CategoriesDataTable } from './components/categories-data-table';

interface Props {
  searchParams: Promise<{ page?: string; take?: string }>;
}

export default async function InventaryCategoriesPage({ searchParams }: Props) {
  const page = (await searchParams).page ? parseInt((await searchParams).page ?? '1') : 1;
  const take = (await searchParams).take ? parseInt((await searchParams).take ?? '12') : 12;
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="bg-background rounded-lg border p-4">
        <h1 className="text-2xl font-bold mb-4">Gestión de Categorias de Inventario</h1>
        <CategoriesDataTable page={page} take={take} />
      </div>
    </div>
  );
}
