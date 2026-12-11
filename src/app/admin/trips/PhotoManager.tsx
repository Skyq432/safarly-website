"use client";
import { useRef, useState } from "react";
import { uploadTripPhoto } from "../actions";

/* Trip photos: upload several, choose the main one, reorder, remove.
   The list is sent with the trip form as hidden "photos" inputs (first = main photo). */

/** Shrink to at most 2000px on the long side and re-encode as JPEG, so uploads are quick and pages stay light */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 900_000) return file;
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.84));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch { return file; }
}

export default function PhotoManager({ initial, library }: { initial: string[]; library: string[] }) {
  const [photos, setPhotos] = useState<string[]>(initial);
  const [busy, setBusy] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onFiles(list: FileList | null) {
    if (!list?.length) return;
    const files = [...list].slice(0, 12); const errs: string[] = [];
    for (let i = 0; i < files.length; i++) {
      setBusy(`Uploading ${i + 1} of ${files.length}…`);
      const fd = new FormData(); fd.append("file", await shrink(files[i]));
      const r = await uploadTripPhoto(fd).catch(() => ({ error: `${files[i].name} couldn't be uploaded.`, url: undefined }));
      if (r.url) setPhotos((p) => [...p, r.url!]); else if (r.error) errs.push(r.error);
    }
    setBusy(""); setErrors(errs);
    if (fileRef.current) fileRef.current.value = "";
  }
  const move = (i: number, d: number) => setPhotos((p) => { const n = [...p]; const j = i + d; if (j < 0 || j >= n.length) return p; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const makeMain = (i: number) => setPhotos((p) => [p[i], ...p.filter((_, k) => k !== i)]);
  const remove = (i: number) => setPhotos((p) => p.filter((_, k) => k !== i));
  const btn = "rounded-md bg-white/95 px-2 py-1 text-xs font-semibold text-[#0b1c28] shadow hover:bg-white disabled:opacity-40";

  return (
    <div>
      {photos.map((src) => <input key={src} type="hidden" name="photos" value={src} />)}
      {photos.length ? (
        <ul className="grid grid-cols-2 gap-3">
          {photos.map((src, i) => (
            <li key={src} className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 aspect-[16/10] ring-2 ring-[#dea253]" : "aspect-[4/3]"}`}>
              <div className="absolute inset-0 bg-[#dde5eb] bg-cover bg-center" style={{ backgroundImage: `url("${src}")` }} />
              {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-[#dea253] px-2.5 py-0.5 text-xs font-semibold text-[#0b1c28]">Main photo</span>}
              <div className="absolute inset-x-2 bottom-2 flex flex-wrap gap-1.5">
                {i > 0 && <button type="button" className={btn} onClick={() => makeMain(i)}>Make main</button>}
                <button type="button" className={btn} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier">←</button>
                <button type="button" className={btn} onClick={() => move(i, 1)} disabled={i === photos.length - 1} aria-label="Move later">→</button>
                <button type="button" className={`${btn} text-[#9a3b30]`} onClick={() => remove(i)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="rounded-xl border border-dashed border-[#cfd8de] p-6 text-center text-sm text-[#5f707c]">No photos yet. Add at least one: it shows on the trip card.</p>}

      <label className={`mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-dashed px-4 py-3 text-sm font-semibold ${busy ? "border-[#cfd8de] text-[#5f707c]" : "border-[#dea253] text-[#73552a] hover:bg-[#fbf1df]"}`}>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" disabled={!!busy} onChange={(e) => onFiles(e.target.files)} />
        {busy || "+ Upload photos"}
      </label>
      <p className="mt-2 text-xs text-[#5f707c]">JPG, PNG or WebP, up to 12 at a time. Landscape photos look best. Photos are public once the trip is saved.</p>
      {errors.length > 0 && <ul role="alert" className="mt-3 space-y-1 rounded-lg bg-[#f8e6e4] px-3 py-2.5 text-sm text-[#9a3b30]">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-medium text-[#1d3c52]">Or add a photo already on the website</summary>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {library.map((src) => (
            <button key={src} type="button" disabled={photos.includes(src)} onClick={() => setPhotos((p) => [...p, src])}
              className="aspect-square rounded-lg bg-cover bg-center ring-[#dea253] hover:ring-2 disabled:opacity-30" style={{ backgroundImage: `url("${src}")` }}
              aria-label={`Add ${src.replace("/media/", "")}`} />
          ))}
        </div>
      </details>
    </div>
  );
}
