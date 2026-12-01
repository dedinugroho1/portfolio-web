# Portofolio Dedi Nugroho

Website portofolio satu halaman untuk web developer freelance. Calon klien dapat melihat proyek, pengalaman, dan keahlian, lalu menghubungi lewat WhatsApp.

## Fitur

- Navbar sticky dengan menu Proyek, Tentang, Keahlian, dan Kontak, plus menu khusus layar HP.
- Mode terang dan gelap. Saat pertama dibuka mengikuti pengaturan perangkat, pilihan manual disimpan di browser.
- Hero dengan status ketersediaan, headline, tombol Lihat Proyek, dan tombol Hubungi via WhatsApp.
- Proyek Pilihan dengan filter kategori (Semua, Web App, Desain UI, Otomatisasi).
- Pop-up studi kasus berisi Masalah, Solusi, Hasil, serta tautan demo dan source code.
- Tentang dan riwayat pengalaman, dengan tombol Unduh CV.
- Keahlian dalam tiga kelompok: Frontend, Backend & Database, AI & Otomatisasi.
- Form kontak (Nama, Jenis Proyek, Pesan) yang membuka WhatsApp dengan pesan tersusun. Tidak ada data yang dikirim ke server.
- Footer berisi nama, GitHub, LinkedIn, dan email.

Dibangun dengan Next.js (App Router), TypeScript, Tailwind CSS, dan lucide-react. Tanpa database dan tanpa login.

## Menjalankan di komputer

Membutuhkan [Bun](https://bun.sh).

1. Pasang dependensi:
   ```bash
   bun install
   ```
2. Jalankan server pengembangan:
   ```bash
   bun dev
   ```
3. Buka http://localhost:3000 di browser.

Tidak ada variabel lingkungan yang perlu diisi.

Perintah lain:

- `bun run lint` untuk memeriksa kode.
- `bunx tsc --noEmit` untuk memeriksa tipe TypeScript.
- `bun run build` untuk membuat build produksi.

## Mengubah konten

Seluruh konten ada di satu file: `src/data/portfolio.ts`. Edit file ini lalu jalankan ulang aplikasi.

- `seo`: judul halaman, deskripsi, dan alamat situs (`urlSitus`, dipakai untuk gambar pratinjau saat tautan dibagikan).
- `profil`: nama, status, headline, paragraf hero, perkenalan, ajakan di bagian Kontak, email, dan nama file CV.
- `whatsapp.nomor`: hanya angka dengan kode negara, tanpa tanda plus atau spasi (contoh `6281234567890`).
- `mediaSosial`: tautan GitHub dan LinkedIn.
- `proyek`: daftar proyek. Kategori wajib salah satu dari `Web App`, `Desain UI`, atau `Otomatisasi`, dan tag maksimal 3. TypeScript akan menolak build jika aturan ini dilanggar. Tautan demo dan source code boleh dikosongkan, tombolnya otomatis disembunyikan.
- `pengalaman`: riwayat kerja. Urutan tampil otomatis dari tahun terbaru. Tulis `sekarang` untuk pekerjaan yang masih berjalan, misalnya `2024 - sekarang`.
- `keahlian`: tepat tiga kelompok, masing-masing berisi daftar teks.

File CV ada di `public/cv-dedi-nugroho.pdf`. Ganti dengan CV asli memakai nama file yang sama, atau ubah `profil.namaFileCv`.

## Deploy ke Vercel

1. Unggah proyek ini ke repositori GitHub.
2. Masuk ke [vercel.com](https://vercel.com), pilih Add New Project, lalu impor repositori tersebut.
3. Vercel mengenali Next.js secara otomatis. Klik Deploy.
4. Setelah alamat situs terbit, isi alamat itu di `seo.urlSitus` pada file data, lalu push ulang. Alamat saat ini: https://dedi-portfolio-web.vercel.app

Setiap push ke cabang utama akan memicu deploy baru.
