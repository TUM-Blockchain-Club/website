import { cvContentType } from "@/util/recruitingCv";
import type { CvUploadUrlResponse } from "@/types/recruiting";

export class UploadError extends Error {
  constructor(
    message: string,
    readonly code?: string,
  ) {
    super(message);
  }
}

/**
 * Gets a signed upload URL from /api/apply/cv-upload-url and uploads the CV
 * straight to Supabase Storage (XHR for progress). Returns the storage path.
 */
export const uploadCv = async (file: File, onProgress: (fraction: number) => void): Promise<string> => {
  const type = cvContentType(file);
  if (!type) throw new UploadError("Please select a PDF or DOCX file.");
  const res = await fetch("/api/apply/cv-upload-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ size: file.size, type }),
  });
  let data: CvUploadUrlResponse;
  try {
    data = (await res.json()) as CvUploadUrlResponse;
  } catch {
    throw new UploadError("We could not prepare your CV upload. Please try again.");
  }
  if (!data.ok) throw new UploadError(data.message, data.error);

  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", data.signedUrl);
    xhr.setRequestHeader("Content-Type", type);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new UploadError("Uploading your CV failed. Please check the file and try again."));
    xhr.onerror = () => reject(new UploadError("Uploading your CV failed. Please check your connection and try again."));
    xhr.send(file);
  });
  onProgress(1);
  return data.path;
};
