"use client";

import { useRef, useState } from "react";
import { dataPortofolio, daftarKategoriProyek } from "@/data/portfolio";
import { buatTautanWhatsApp } from "@/lib/whatsapp";

const pilihanJenisProyek = [...daftarKategoriProyek, "Lainnya"];

const kelasInput =
  "w-full rounded-lg border border-garis bg-permukaan px-3 text-base text-teks transition-colors duration-200 placeholder:text-teks-sekunder hover:border-teks-sekunder focus-visible:border-primer-500 aria-invalid:border-error";

type NamaField = "nama" | "jenisProyek" | "pesan";
type DaftarError = Partial<Record<NamaField, string>>;
type Status = { jenis: "sukses" | "error"; pesan: string } | null;

export default function KontakForm() {
  const [errors, setErrors] = useState<DaftarError>({});
  const [status, setStatus] = useState<Status>(null);
  const [sedangMembuka, setSedangMembuka] = useState(false);
  const kunciKirim = useRef(false);

  function kirim(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (kunciKirim.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const nama = String(data.get("nama") ?? "").trim();
    const jenisProyek = String(data.get("jenisProyek") ?? "");
    const pesan = String(data.get("pesan") ?? "").trim();

    const errorBaru: DaftarError = {};
    if (nama === "") errorBaru.nama = "Nama wajib diisi.";
    else if (nama.length < 2 || nama.length > 60)
      errorBaru.nama = "Nama harus 2 sampai 60 karakter.";
    if (!pilihanJenisProyek.includes(jenisProyek))
      errorBaru.jenisProyek = "Jenis proyek wajib dipilih.";
    if (pesan.length < 10) errorBaru.pesan = "Pesan wajib diisi, minimal 10 karakter.";
    else if (pesan.length > 1000) errorBaru.pesan = "Pesan maksimal 1000 karakter.";

    setErrors(errorBaru);
    const fieldSalahPertama = (["nama", "jenisProyek", "pesan"] as const).find(
      (field) => errorBaru[field],
    );
    if (fieldSalahPertama) {
      setStatus(null);
      const elemen = form.elements.namedItem(fieldSalahPertama);
      if (elemen instanceof HTMLElement) elemen.focus();
      return;
    }

    kunciKirim.current = true;
    setSedangMembuka(true);
    const namaPemilik = dataPortofolio.profil.nama.split(" ")[0];
    const isiPesan = `Halo ${namaPemilik}, saya ${nama}.\nJenis proyek: ${jenisProyek}.\nPesan:\n${pesan}`;
    const tabWhatsApp = window.open(
      buatTautanWhatsApp(dataPortofolio.whatsapp.nomor, isiPesan),
      "_blank",
    );

    if (tabWhatsApp) {
      tabWhatsApp.opener = null;
      form.reset();
      setStatus({
        jenis: "sukses",
        pesan: "Pesan siap dikirim. WhatsApp sudah dibuka di tab baru.",
      });
    } else {
      setStatus({
        jenis: "error",
        pesan: "Tab WhatsApp tidak terbuka. Izinkan pop-up untuk situs ini, lalu coba lagi.",
      });
    }
    setTimeout(() => {
      kunciKirim.current = false;
      setSedangMembuka(false);
    }, 1000);
  }

  return (
    <form noValidate onSubmit={kirim} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="kontak-nama" className="text-sm font-semibold">
          Nama
        </label>
        <input
          id="kontak-nama"
          name="nama"
          type="text"
          autoComplete="name"
          required
          maxLength={60}
          aria-invalid={errors.nama ? true : undefined}
          aria-describedby="kontak-nama-error"
          className={`${kelasInput} h-11`}
        />
        <p id="kontak-nama-error" className="text-sm text-error empty:hidden">
          {errors.nama}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="kontak-jenis" className="text-sm font-semibold">
          Jenis Proyek
        </label>
        <select
          id="kontak-jenis"
          name="jenisProyek"
          required
          defaultValue=""
          aria-invalid={errors.jenisProyek ? true : undefined}
          aria-describedby="kontak-jenis-error"
          className={`${kelasInput} h-11`}
        >
          <option value="" disabled>
            Pilih jenis proyek
          </option>
          {pilihanJenisProyek.map((jenis) => (
            <option key={jenis} value={jenis}>
              {jenis}
            </option>
          ))}
        </select>
        <p id="kontak-jenis-error" className="text-sm text-error empty:hidden">
          {errors.jenisProyek}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="kontak-pesan" className="text-sm font-semibold">
          Pesan
        </label>
        <textarea
          id="kontak-pesan"
          name="pesan"
          rows={6}
          required
          maxLength={1000}
          aria-invalid={errors.pesan ? true : undefined}
          aria-describedby="kontak-pesan-error"
          className={`${kelasInput} resize-y py-2.5`}
        />
        <p id="kontak-pesan-error" className="text-sm text-error empty:hidden">
          {errors.pesan}
        </p>
      </div>

      <div className="flex flex-col items-start gap-3">
        <button type="submit" disabled={sedangMembuka} className="tombol-utama">
          Kirim ke WhatsApp
        </button>
        <p
          role="status"
          className={`text-sm empty:hidden ${status?.jenis === "error" ? "text-error" : "text-sukses"}`}
        >
          {status?.pesan}
        </p>
      </div>
    </form>
  );
}
