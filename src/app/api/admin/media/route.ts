import { getSession } from "@/modules/auth/session";
import { createMedia } from "@/modules/media/media.repository";

const MAX_SIZE = 6 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ error: "Tidak memiliki akses." }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return Response.json({ error: "File tidak ditemukan." }, { status: 400 });
  }

  if (file.size > MAX_SIZE) {
    return Response.json(
      { error: "Ukuran file maksimal 6 MB." },
      { status: 413 },
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return Response.json(
      { error: "Format file harus JPG, PNG, WEBP, AVIF, atau PDF." },
      { status: 415 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const created = await createMedia({
    filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 240) || "file",
    mimeType: file.type,
    size: file.size,
    data: buffer.toString("base64"),
  });

  if (!created) {
    return Response.json({ error: "Gagal menyimpan file." }, { status: 500 });
  }

  return Response.json({
    id: created.id,
    url: `/api/media/${created.id}?filename=${encodeURIComponent(created.filename)}`,
    filename: created.filename,
    mimeType: created.mimeType,
    size: created.size,
  });
}
