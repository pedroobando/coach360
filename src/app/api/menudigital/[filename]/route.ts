import { NextRequest } from 'next/server';
import { dnloadFileFromR2 } from '@/actions';
import { tryCatch } from '@/utils';
import { getMinioClient } from '@/lib/minio-client';

interface Props {
  params: Promise<{ filename: string }>;
}

// Handler de la solicitud GET
export async function GET(request: NextRequest, { params }: Props): Promise<Response> {
  const { filename } = await params;

  let minioClient;
  try {
    minioClient = getMinioClient();
  } catch (error) {
    console.error('Error initializing MinIO client:', error);
    return new Response('Storage service not available.', { status: 503 });
  }

  // First get object stat to get metadata (including content-type)
  const [objectStat, statError] = await tryCatch(minioClient.statObject('menudigital', filename));

  if (statError) {
    return new Response('Image not found.', { status: 404 });
  }

  const [dataStream, errorImage] = await tryCatch(dnloadFileFromR2(filename, 'menudigital'));

  // Si el objeto no existe, devuelve un error 404
  if (errorImage) {
    return new Response('Image not found.', { status: 404 });
  }

  // Create a buffer from the stream
  const chunks: Uint8Array[] = [];
  for await (const chunk of dataStream as AsyncIterable<Uint8Array>) {
    chunks.push(chunk);
  }
  const buffer = Buffer.concat(chunks);

  // Set appropriate headers for image delivery
  const headers = new Headers();

  // Use the content type from the object stat metadata, or guess from file extension
  const contentType = objectStat?.metaData?.['content-type'] || guessContentType(filename);
  headers.set('Content-Type', contentType);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable'); // Cache for 1 year

  return new Response(buffer, {
    headers: headers,
  });
}

// Helper function to guess content type based on file extension
function guessContentType(filename: string): string {
  if (filename.endsWith('.png')) {
    return 'image/png';
  } else if (filename.endsWith('.gif')) {
    return 'image/gif';
  } else if (filename.endsWith('.webp')) {
    return 'image/webp';
  } else if (filename.endsWith('.svg')) {
    return 'image/svg+xml';
  } else {
    // Default to jpeg for other image extensions
    return 'image/jpeg';
  }
}
