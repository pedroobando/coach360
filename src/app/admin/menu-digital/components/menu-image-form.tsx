'use client';

import { Button } from '@/components/ui/button';
import { useMenuImageForm } from '../hooks/use-menu-image';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';

interface MenuImageFormProps {
  onClose: () => void;
  menuId: string;
  maxImages?: number;
}

export function MenuImageForm({ onClose, menuId, maxImages = 5 }: MenuImageFormProps) {
  const {
    images,
    isLoading,
    uploadSingleImage,
    deleteSingleImage,
    onClose: closeForm,
  } = useMenuImageForm({ menuId, maxImages, onClose });

  const [isUploading, setIsUploading] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    // 1. Validar límite ANTES de seleccionar
    if (images.length >= maxImages) {
      toast(`Límite máximo de ${maxImages} imágenes alcanzado`);
      return;
    }

    // 2. Tomar SOLO la primera imagen (no múltiple)
    const file = event.target.files?.[0];
    if (!file) return;

    // 3. Validación EXISTENTE (mantener igual)
    const accept = 'image/jpeg,image/jpg,image/webp,image/png,image/avif';
    const maxSize = 1024 * 1024; // 1MB

    const validTypes = accept.split(',');
    if (!validTypes.includes(file.type)) {
      const errorMsg = `Formato no válido. Formatos aceptados: ${accept.replace(/image\//g, '').replace(/,/g, ', ')}`;
      toast(errorMsg);
      return;
    }

    // Validar tamaño
    if (file.size > maxSize) {
      const maxSizeKB = Math.round(maxSize / 1024);
      const fileSizeKB = Math.round(file.size / 1024);
      const errorMsg = `La imagen es demasiado grande. Máximo: ${maxSizeKB}KB (archivo: ${fileSizeKB}KB)`;
      toast(errorMsg);
      return;
    }

    // 4. UPLOAD INMEDIATO
    setIsUploading(true);
    try {
      await uploadSingleImage(file);
      toast.success('Imagen subida correctamente');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      toast.error(`Error al subir imagen: ${errorMessage}`);
    } finally {
      setIsUploading(false);
      event.target.value = ''; // Reset input para permitir reseleccionar misma imagen
    }
  };

  const handleDelete = async (imageId: string, filename: string) => {
    // Eliminación INMEDIATA sin confirmación
    setIsDeletingId(imageId);

    try {
      await deleteSingleImage(imageId, filename);
      toast.success('Imagen eliminada');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      toast.error(`Error al eliminar imagen: ${errorMessage}`);
    } finally {
      setIsDeletingId(null);
    }
  };

  const addImage = () => {
    document.getElementById('image-input')?.click();
  };

  if (isLoading) {
    return (
      <div className="border rounded-lg p-4 mb-4 bg-muted/20">
        <div className="flex justify-center items-center h-32">
          <p className="text-gray-500">Cargando imágenes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-4 mb-4 bg-muted/20">
      {/* Input file oculto - SINGLE, no multiple */}
      <input
        id="image-input"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        disabled={images.length >= maxImages || isUploading}
      />

      {/* Miniaturas - SOLO imágenes de BD */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-4">
          {images.map((image) => (
            <div key={image.id} className="relative border rounded p-1">
              <Image
                src={`/api/menudigital/${image.imagen}`}
                alt="Imagen del menú"
                width={264}
                height={264}
                className="w-full h-28 object-cover rounded"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-0 right-0 h-6 w-6 p-0"
                onClick={() => handleDelete(image.id, image.imagen)}
                disabled={isUploading || isDeletingId === image.id}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Contador y botón añadir */}
      <div className="flex items-center gap-4 mb-4">
        <span className={`text-sm font-medium ${images.length >= maxImages ? 'text-red-600' : 'text-gray-600'}`}>
          Imágenes: {images.length}/{maxImages}
        </span>
        <Button type="button" variant="outline" onClick={addImage} disabled={images.length >= maxImages || isUploading}>
          {isUploading ? 'Subiendo...' : 'Añadir Imagen'}
        </Button>
      </div>

      {/* Botón Cerrar (antes Cancelar) */}
      <div className="flex justify-end">
        <Button type="button" variant="outline" onClick={closeForm}>
          Cerrar
        </Button>
      </div>
    </div>
  );
}
