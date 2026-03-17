import { IPlace } from '@/interfaces';
import { getPlacePage } from '@/actions/place/get-place';
import { insPlace } from '@/actions/place/ins-place';
import { setPlace } from '@/actions/place/set-place';
import { delPlace } from '@/actions/place/del-place';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { toast } from 'sonner';

interface PropsDTable {
  page: number;
  take: number;
  onlyActive: boolean;
}

export const usePlaceDataTable = ({ page, take, onlyActive }: PropsDTable) => {
  // const [places, setPlaces] = useState<IPlace[]>([]);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editing, setEditing] = useState<IPlace | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Query para obtener todos los lugares
  const {
    data: places,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['places', `page:${page}&take:${take}`],
    queryFn: async () => {
      const { totPage, data } = await getPlacePage({ onlyActive, page, take });
      setTotalPage(totPage);
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutación para crear un lugar
  const createMutation = useMutation({
    mutationFn: insPlace,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['places', `page:${page}&take:${take}`] });
      toast.success('Área o ambiente creado exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al crear área o ambiente: ${error.message}`);
    },
  });

  // Mutación para actualizar un lugar
  const updateMutation = useMutation({
    mutationFn: setPlace,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['places', `page:${page}&take:${take}`] });
      toast.success('Área o ambiente actualizado exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al actualizar área o ambiente: ${error.message}`);
    },
  });

  // Mutación para eliminar un lugar
  const deleteMutation = useMutation({
    mutationFn: delPlace,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['places', `page:${page}&take:${take}`] });
      toast.success('Área o ambiente eliminado exitosamente');
    },
    onError: (error) => {
      toast.error(`Error al eliminar área o ambiente: ${error.message}`);
    },
  });

  const handleDelete = (id: string) => {
    setItemToDelete(id);
    setShowConfirmDialog(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      deleteMutation.mutate(itemToDelete);
      setItemToDelete(null);
      setShowConfirmDialog(false);
    }
  };

  const handleCancelDelete = () => {
    setItemToDelete(null);
    setShowConfirmDialog(false);
  };

  const handleEditPlace = (place: IPlace) => {
    // Esta función se pasará al DataTable para manejar la edición
    setEditing(place);
    setShowEditForm(true);
    setShowCreateForm(false); // Asegurarse de que el formulario de creación esté oculto
  };

  // const columns = getColumns(handleDelete, handleEditPlace, deleteMutation.isPending);

  // Función para manejar la creación de un nuevo lugar
  const handleCreate = (place: IPlace) => {
    createMutation.mutate(place);
    setShowCreateForm(false);
  };

  // Función para manejar la actualización de un lugar
  const handleUpdate = (place: IPlace) => {
    updateMutation.mutate(place);
    setShowEditForm(false);
    setEditing(null);
  };

  // Función para manejar la cancelación de formularios
  const handleCancelForm = () => {
    setShowCreateForm(false);
    setShowEditForm(false);
    setEditing(null);
  };

  return {
    places,
    isLoading,
    isError,
    error,

    handleConfirmDelete,
    handleCancelDelete,
    handleCancelForm,
    handleCreate,
    handleDelete,
    handleEditPlace,
    handleUpdate,

    totalPage,
    showCreateForm,
    showEditForm,
    editing,
    showConfirmDialog,

    deleteMutation,
    createMutation,
    updateMutation,

    setShowConfirmDialog,
    setShowCreateForm,
    setShowEditForm,
    setEditing,
  };
};
