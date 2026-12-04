import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { media } from "@/db/schema";

export type NewMedia = {
  filename: string;
  mimeType: string;
  size: number;
  data: string;
};

export async function createMedia(values: NewMedia) {
  const db = await getDb();
  const [created] = await db.insert(media).values(values).returning({
    id: media.id,
    filename: media.filename,
    mimeType: media.mimeType,
    size: media.size,
  });
  return created;
}

export async function getMediaById(id: string) {
  const db = await getDb();
  const [file] = await db
    .select()
    .from(media)
    .where(eq(media.id, id))
    .limit(1);
  return file ?? null;
}
