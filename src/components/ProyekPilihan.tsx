"use client";

import { ExternalLink, X } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { dataPortofolio, daftarKategoriProyek, type Proyek } from "@/data/portfolio";

const pilihanFilter = ["Semua", ...daftarKategoriProyek] as const;

export default function ProyekPilihan() {
  const [filter, setFilter] = useState<(typeof pilihanFilter)[number]>("Semua");
  const [proyekTerbuka, setProyekTerbuka] = useState<Proyek | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pemicuRef = useRef<HTMLButtonElement | null>(null);

  const proyekTampil =
    filter === "Semua"
      ? dataPortofolio.proyek
      : dataPortofolio.proyek.filter((item) => item.kategori === filter);

  function bukaStudiKasus(item: Proyek, pemicu: HTMLButtonElement) {
    pemicuRef.current = pemicu;
    flushSync(() => setProyekTerbuka(item));
    dialogRef.current?.showModal();
  }

  return (
    <>
      <div role="group" aria-label="Filter kategori proyek" className="flex flex-wrap gap-2">
        {pilihanFilter.map((kategori) => {
          const aktif = kategori === filter;
          return (
            <button
              key={kategori}
              type="button"
              aria-pressed={aktif}
              onClick={() => setFilter(kategori)}
              className={`h-9 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors duration-200 ${
                aktif
                  ? "border-aksen text-aksen"
                  : "border-garis text-teks-sekunder hover:bg-panel hover:text-teks"
              }`}
            >
              {kategori}
            </button>
          );
        })}
      </div>

      {proyekTampil.length === 0 ? (
        <p className="mt-8 text-teks-sekunder">Belum ada proyek di kategori ini.</p>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {proyekTampil.map((item) => (
            <li key={item.id}>
              <article className="group relative flex h-full flex-col rounded-2xl border border-garis bg-permukaan p-6 transition-colors duration-200 hover:bg-panel has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-2 has-[button:focus-visible]:outline-primer-500 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-bold text-aksen tabular-nums">
                    {String(item.nomor).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-panel px-2.5 py-1 text-xs font-semibold text-teks-sekunder transition-colors duration-200 group-hover:bg-permukaan">
                    {item.kategori}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl leading-tight font-bold tracking-[-0.025em] text-teks">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="studi-kasus"
                    onClick={(event) => bukaStudiKasus(item, event.currentTarget)}
                    className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none"
                  >
                    {item.judul}
                  </button>
                </h3>
                <p className="mt-3 text-teks-sekunder">{item.deskripsi}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {item.tags.slice(0, 3).map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-garis px-2 py-1 text-xs font-medium text-teks-sekunder"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        id="studi-kasus"
        aria-modal="true"
        aria-labelledby="studi-kasus-judul"
        onClose={() => pemicuRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-2xl border border-garis bg-permukaan p-0 text-teks shadow-xl shadow-black/10 backdrop:bg-black/40"
      >
        {proyekTerbuka && (
          <>
            <div className="flex items-start justify-between gap-6 border-b border-garis p-6 md:p-8">
              <div>
                <p className="flex items-center gap-3 text-sm font-semibold">
                  <span className="text-aksen tabular-nums">
                    {String(proyekTerbuka.nomor).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-panel px-2.5 py-1 text-xs text-teks-sekunder">
                    {proyekTerbuka.kategori}
                  </span>
                </p>
                <h2
                  id="studi-kasus-judul"
                  className="mt-4 text-2xl leading-tight font-bold tracking-[-0.03em] md:text-3xl"
                >
                  {proyekTerbuka.judul}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Tutup studi kasus"
                onClick={() => dialogRef.current?.close()}
                className="tombol-ikon -mt-1 -mr-2"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <dl className="divide-y divide-garis px-6 md:px-8">
              {(
                [
                  ["Masalah", proyekTerbuka.studiKasus.masalah],
                  ["Solusi", proyekTerbuka.studiKasus.solusi],
                  ["Hasil", proyekTerbuka.studiKasus.hasil],
                ] as const
              ).map(([label, isi]) => (
                <div key={label} className="grid gap-2 py-6 md:grid-cols-[7rem_1fr] md:gap-6">
                  <dt className="label pt-0.5">{label}</dt>
                  <dd className="max-w-[60ch]">{isi}</dd>
                </div>
              ))}
            </dl>

            {(proyekTerbuka.linkDemo || proyekTerbuka.linkSourceCode) && (
              <div className="flex flex-wrap gap-3 border-t border-garis p-6 md:p-8">
                {proyekTerbuka.linkDemo && (
                  <a
                    href={proyekTerbuka.linkDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tombol-utama"
                  >
                    Lihat Demo
                    <ExternalLink aria-hidden="true" size={16} />
                  </a>
                )}
                {proyekTerbuka.linkSourceCode && (
                  <a
                    href={proyekTerbuka.linkSourceCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tombol-sekunder"
                  >
                    Source Code
                    <ExternalLink aria-hidden="true" size={16} />
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
