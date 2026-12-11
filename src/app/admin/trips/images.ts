import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";

/** Photos in public/media that can be used on a trip card */
export async function mediaImages(): Promise<string[]> {
  try {
    const files = await readdir(path.join(process.cwd(), "public", "media"));
    return files.filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort().map((f) => `/media/${f}`);
  } catch {
    return [];
  }
}
