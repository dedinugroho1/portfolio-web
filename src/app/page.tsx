import { Download } from "lucide-react";
import KontakForm from "@/components/KontakForm";
import ProyekPilihan from "@/components/ProyekPilihan";
import { dataPortofolio } from "@/data/portfolio";
import { buatTautanWhatsApp } from "@/lib/whatsapp";

function Bagian({
  id,
  label,
  judul,
  children,
}: {
  id: string;
  label: string;
  judul: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-judul`}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <p className="label">{label}</p>
        <h2
          id={`${id}-judul`}
          className="mt-3 text-4xl leading-[1.1] font-bold tracking-[-0.03em] text-teks md:text-5xl"
        >
          {judul}
        </h2>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

function urutanTahun(tahun: string): number {
  if (/sekarang/i.test(tahun)) return Number.POSITIVE_INFINITY;
  const daftarTahun = tahun.match(/\d{4}/g)?.map(Number) ?? [0];
  return Math.max(...daftarTahun);
}

export default function Beranda() {
  const { profil, whatsapp, pengalaman, keahlian } = dataPortofolio;
  const pengalamanTerurut = [...pengalaman].sort(
    (a, b) => urutanTahun(b.tahun) - urutanTahun(a.tahun),
  );
  const tautanWhatsApp = buatTautanWhatsApp(whatsapp.nomor, whatsapp.pesanPembuka);

  return (
    <>
      <section id="beranda" aria-labelledby="beranda-judul">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pt-20 pb-20 text-center md:px-8 md:pt-32 md:pb-28">
          <p className="inline-flex items-center gap-2 rounded-full bg-panel px-3.5 py-1.5 text-sm font-medium text-teks">
            <span aria-hidden="true" className="size-2 rounded-full bg-aksen" />
            {profil.status}
          </p>
          <h1
            id="beranda-judul"
            className="mt-8 max-w-4xl text-[2.5rem] leading-[1.04] sm:text-5xl font-bold tracking-[-0.04em] text-balance text-teks md:text-7xl"
          >
            {profil.headline}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-teks-sekunder md:text-xl">
            {profil.paragrafHero}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={tautanWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="tombol-utama"
            >
              Hubungi via WhatsApp
            </a>
            <a href="#proyek" className="tombol-sekunder">
              Lihat Proyek
            </a>
          </div>
        </div>
      </section>

      <Bagian id="proyek" label="Proyek" judul="Proyek Pilihan">
        <ProyekPilihan />
      </Bagian>

      <Bagian id="tentang" label="Tentang" judul="Tentang & Pengalaman">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <div className="flex max-w-[60ch] flex-col gap-5 text-lg leading-relaxed">
              {profil.perkenalan.map((paragraf) => (
                <p key={paragraf}>{paragraf}</p>
              ))}
            </div>
            <a href={`/${profil.namaFileCv}`} download className="tombol-sekunder mt-8">
              <Download aria-hidden="true" size={16} />
              Unduh CV
            </a>
          </div>

          <div className="rounded-2xl border border-garis bg-permukaan p-2">
            <h3 className="px-4 pt-4 pb-2 text-lg font-bold tracking-[-0.02em]">Pengalaman</h3>
            <ol>
              {pengalamanTerurut.map((item) => (
                <li
                  key={`${item.tahun}-${item.instansi}`}
                  className="rounded-xl px-4 py-4 transition-colors duration-200 hover:bg-panel"
                >
                  <p className="text-sm font-semibold text-teks-sekunder tabular-nums">
                    {item.tahun}
                  </p>
                  <p className="mt-1 font-semibold text-teks">{item.peran}</p>
                  <p className="text-teks-sekunder">{item.instansi}</p>
                  <p className="mt-2">{item.deskripsi}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Bagian>

      <Bagian id="keahlian" label="Keahlian" judul="Keahlian">
        <div className="grid gap-5 md:grid-cols-3">
          {keahlian.map((kelompok) => (
            <div key={kelompok.nama} className="rounded-2xl bg-panel p-6 md:p-7">
              <h3 className="text-xl font-bold tracking-[-0.02em]">{kelompok.nama}</h3>
              <ul className="mt-4 divide-y divide-garis">
                {kelompok.daftar.map((item) => (
                  <li key={item} className="py-2.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Bagian>

      <Bagian id="kontak" label="Kontak" judul="Mari bicarakan proyek Anda">
        <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-12">
          <div className="rounded-2xl border border-garis bg-permukaan p-6 md:p-10">
            <p className="max-w-[60ch] text-lg leading-relaxed text-teks-sekunder">
              {profil.ajakanKontak}
            </p>
            <div className="mt-8 max-w-xl">
              <KontakForm />
            </div>
          </div>
          <dl className="flex flex-col gap-3 self-start">
            <div className="rounded-2xl bg-panel p-5">
              <dt className="label">WhatsApp</dt>
              <dd className="mt-1">
                <a
                  href={tautanWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teks tabular-nums transition-colors duration-200 hover:text-aksen"
                >
                  +{whatsapp.nomor}
                </a>
              </dd>
            </div>
            <div className="rounded-2xl bg-panel p-5">
              <dt className="label">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profil.emailKontak}`}
                  className="font-semibold break-all text-teks transition-colors duration-200 hover:text-aksen"
                >
                  {profil.emailKontak}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Bagian>
    </>
  );
}
