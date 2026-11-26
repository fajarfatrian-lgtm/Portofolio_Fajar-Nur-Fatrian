import { getDownloadURL, ref } from 'firebase/storage';
import { storage } from '../firebase';

export interface CvDownloadResult {
  ok: boolean;
  source?: 'firebase-storage' | 'local-asset';
  error?: string;
}

async function fetchValidPdfBlob(url: string): Promise<Blob> {
  const response = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while fetching document`);
  }

  const buffer = await response.arrayBuffer();
  const headerBytes = new Uint8Array(buffer.slice(0, 5));
  const headerText = String.fromCharCode(...headerBytes);

  if (!headerText.startsWith('%PDF-')) {
    throw new Error('Fetched resource is not a valid PDF file');
  }

  return new Blob([buffer], { type: 'application/pdf' });
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 15000);
}

/**
 * Securely resolves and downloads the CV PDF:
 * 1. Checks Firebase Storage (`firebaseStoragePath`) via `getDownloadURL` first.
 * 2. Falls back seamlessly to the verified bundled/public PDF asset if not yet uploaded to Storage.
 * 3. Validates the `%PDF-` signature before triggering a clean Blob download.
 */
export async function downloadCvPdf(
  localPdfPath: string,
  downloadFilename: string,
  firebaseStoragePath?: string
): Promise<CvDownloadResult> {
  if (firebaseStoragePath) {
    try {
      const storageRef = ref(storage, firebaseStoragePath);
      const downloadUrl = await getDownloadURL(storageRef);
      const storageBlob = await fetchValidPdfBlob(downloadUrl);
      triggerBlobDownload(storageBlob, downloadFilename);
      return { ok: true, source: 'firebase-storage' };
    } catch {
      // Storage object not yet uploaded or CORS restricted — fall back cleanly to local verified PDF
    }
  }

  try {
    const localBlob = await fetchValidPdfBlob(localPdfPath);
    triggerBlobDownload(localBlob, downloadFilename);
    return { ok: true, source: 'local-asset' };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal mengunduh file dokumen PDF.',
    };
  }
}

