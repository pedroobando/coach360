'use client';

import { IMenuImage } from '@/interfaces';
import { useEffect, useState } from 'react';
import { delFileFromR2, delMenuImage, getMenuImagebyMenuId, uploadFileToR2, insMenuImage } from '@/actions';
import { tryCatch } from '@/utils';

interface MenuImageFormProps {
  menuId: string;
  maxImages?: number;
  onClose: () => void;
}

const bucketName: string = 'menudigital';

export const useMenuImageForm = ({ menuId, maxImages = 5, onClose }: MenuImageFormProps) => {
  const [images, setImages] = useState<IMenuImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar imágenes existentes
  const loadImages = async (): Promise<IMenuImage[]> => {
    try {
      if (menuId.length >= 1) {
        const loadedImages = await getMenuImagebyMenuId(menuId);
        setImages(loadedImages);
        return loadedImages;
      }
      return [];
    } catch (error) {
      console.error('Error al obtener imágenes del menú:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Cargar imágenes al inicio
  useEffect(() => {
    loadImages();
  }, [menuId]);

  // Subir una sola imagen inmediatamente
  const uploadSingleImage = async (file: File): Promise<IMenuImage> => {
    try {
      // 1. Convertir a WebP usando el endpoint API
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/convert-to-webp', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`Error al convertir imagen: ${response.statusText}`);
      }
      
      const blob = await response.blob();
      
      // Crear un nuevo File con el blob convertido
      const webpFile = new File([blob], `${file.name.split('.').slice(0, -1).join('.')}.webp`, {
        type: 'image/webp',
      });
      
      // 2. Subir a MinIO
      const [uploadResult, uploadError] = await tryCatch(
        uploadFileToR2({ bucketName, objectR2: webpFile })
      );

      if (uploadError) {
        throw new Error(`Error al subir imagen a MinIO: ${uploadError.message}`);
      }

      // 3. Insertar en BD
      const menuData: IMenuImage = {
        id: `${menuId}-${Date.now()}`,
        menuId,
        imagen: uploadResult.fileName,
      };

      const [insertResult, insertError] = await tryCatch(
        insMenuImage([menuData])
      );

      if (insertError) {
        // Si falla la inserción, intentar eliminar el archivo de MinIO
        await delFileFromR2(uploadResult.fileName, bucketName).catch(() => {});
        throw new Error(`Error al guardar imagen en BD: ${insertError.message}`);
      }

      // 4. Actualizar estado local
      setImages(prev => [insertResult, ...prev]); // Nueva al principio
       
      return insertResult;
    } catch (error) {
      console.error('Error en uploadSingleImage:', error);
      throw error;
    }
  };

  // Eliminar una imagen inmediatamente
  const deleteSingleImage = async (imageId: string, filename: string): Promise<void> => {
    try {
      // 1. Eliminar de MinIO
      await delFileFromR2(filename, bucketName);
      
      // 2. Eliminar de BD
      await delMenuImage(imageId);
      
      // 3. Actualizar estado local
      setImages(prev => prev.filter(img => img.id !== imageId));
    } catch (error) {
      console.error('Error en deleteSingleImage:', error);
      throw error;
    }
  };

  return {
    images,
    isLoading,
    uploadSingleImage,
    deleteSingleImage,
    loadImages,
    onClose,
  };
};
