"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { dataPortofolio } from "@/data/portfolio";

const tautanMenu = [
  { href: "#proyek", label: "Proyek" },
  { href: "#tentang", label: "Tentang" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#kontak", label: "Kontak" },
];

const KUNCI_TEMA = "tema";
const skripTema = `(function(){try{var t=localStorage.getItem("${KUNCI_TEMA}");if(t==="dark"||t==="light")document.documentElement.classList.add(t)}catch(e){}})()`;
const kueriModeGelap = "(prefers-color-scheme: dark)";

function pantauTema(beriTahu: () => void) {
  const media = window.matchMedia(kueriModeGelap);
  const pengamat = new MutationObserver(beriTahu);
  media.addEventListener("change", beriTahu);
  pengamat.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => {
    media.removeEventListener("change", beriTahu);
    pengamat.disconnect();
  };
}

function temaSaatIni(): "dark" | "light" {
  const kelas = document.documentElement.classList;
  if (kelas.contains("dark")) return "dark";
  if (kelas.contains("light")) return "light";
  return window.matchMedia(kueriModeGelap).matches ? "dark" : "light";
}

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const tombolMenuRef = useRef<HTMLButtonElement>(null);
  const skripTerpasang = useRef(false);

  // Skrip dijalankan browser saat HTML dibaca, sebelum tampil, agar tidak ada kedipan warna.
  // Bila localStorage tidak bisa dibaca, tema tetap mengikuti prefers-color-scheme lewat CSS.
  useServerInsertedHTML(() => {
    if (skripTerpasang.current) return null;
    skripTerpasang.current = true;
    return <script dangerouslySetInnerHTML={{ __html: skripTema }} />;
  });

  const tema = useSyncExternalStore(pantauTema, temaSaatIni, () => null);

  // Mode dev React memasang ulang <html> dan menghapus kelas dari skrip head, jadi kelas dipasang lagi di sini.
  useLayoutEffect(() => {
    try {
      const tersimpan = localStorage.getItem(KUNCI_TEMA);
      if (tersimpan === "dark" || tersimpan === "light") {
        document.documentElement.classList.add(tersimpan);
      }
    } catch {
      // localStorage tidak bisa dibaca: tema tetap mengikuti pengaturan perangkat.
    }
  }, []);

  useEffect(() => {
    if (!menuTerbuka) return;
    function tutupDenganEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuTerbuka(false);
        tombolMenuRef.current?.focus();
      }
    }
    document.addEventListener("keydown", tutupDenganEsc);
    return () => document.removeEventListener("keydown", tutupDenganEsc);
  }, [menuTerbuka]);

  function gantiTema() {
    const tujuan = temaSaatIni() === "dark" ? "light" : "dark";
    const html = document.documentElement;
    html.classList.remove("dark", "light");
    html.classList.add(tujuan);
    try {
      localStorage.setItem(KUNCI_TEMA, tujuan);
    } catch {
      // localStorage tidak tersedia (misalnya mode privat): tema tetap berganti untuk sesi ini saja.
    }
  }

  const labelTema =
    tema === "dark"
      ? "Ganti ke mode terang"
      : tema === "light"
        ? "Ganti ke mode gelap"
        : "Ganti mode tema";

  return (
    <header className="sticky top-0 z-40 border-b border-garis bg-permukaan">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8"
      >
        <a
          href="#beranda"
          onClick={() => setMenuTerbuka(false)}
          className="text-lg font-bold tracking-[-0.03em] text-teks"
        >
          {dataPortofolio.profil.nama}
        </a>

        <div className="flex items-center gap-1 md:gap-4">
          <ul className="hidden items-center gap-1 md:flex">
            {tautanMenu.map((tautan) => (
              <li key={tautan.href}>
                <a
                  href={tautan.href}
                  className="rounded-full px-3 py-1.5 text-[15px] font-medium text-teks transition-colors duration-200 hover:bg-panel"
                >
                  {tautan.label}
                </a>
              </li>
            ))}
          </ul>

          <button type="button" onClick={gantiTema} aria-label={labelTema} className="tombol-ikon">
            <Moon aria-hidden="true" size={16} className="dark:hidden" />
            <Sun aria-hidden="true" size={16} className="hidden dark:block" />
          </button>

          <button
            ref={tombolMenuRef}
            type="button"
            onClick={() => setMenuTerbuka((terbuka) => !terbuka)}
            aria-label={menuTerbuka ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuTerbuka}
            aria-controls="menu-hp"
            className="tombol-ikon md:hidden"
          >
            {menuTerbuka ? (
              <X aria-hidden="true" size={18} />
            ) : (
              <Menu aria-hidden="true" size={18} />
            )}
          </button>
        </div>
      </nav>

      <div id="menu-hp" hidden={!menuTerbuka} className="border-t border-garis md:hidden">
        <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-3 py-3">
          {tautanMenu.map((tautan) => (
            <li key={tautan.href}>
              <a
                href={tautan.href}
                onClick={() => setMenuTerbuka(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-teks transition-colors duration-200 hover:bg-panel"
              >
                {tautan.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
