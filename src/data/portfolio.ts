export const daftarKategoriProyek = ["Web App", "Desain UI", "Otomatisasi"] as const;

export type KategoriProyek = (typeof daftarKategoriProyek)[number];

export type Proyek = {
  id: string;
  nomor: number;
  judul: string;
  kategori: KategoriProyek;
  deskripsi: string;
  tags: [string] | [string, string] | [string, string, string];
  studiKasus: {
    masalah: string;
    solusi: string;
    hasil: string;
  };
  linkDemo?: string;
  linkSourceCode?: string;
};

export type Pengalaman = {
  tahun: string;
  peran: string;
  instansi: string;
  deskripsi: string;
};

export type KelompokKeahlian = {
  nama: "Frontend" | "Backend & Database" | "AI & Otomatisasi";
  daftar: string[];
};

export type DataPortofolio = {
  seo: {
    judul: string;
    deskripsi: string;
    urlSitus: string;
  };
  profil: {
    nama: string;
    status: string;
    headline: string;
    paragrafHero: string;
    perkenalan: string[];
    ajakanKontak: string;
    emailKontak: string;
    namaFileCv: string;
  };
  whatsapp: {
    nomor: string;
    pesanPembuka: string;
  };
  mediaSosial: {
    github: string;
    linkedin: string;
  };
  proyek: Proyek[];
  pengalaman: Pengalaman[];
  keahlian: [KelompokKeahlian, KelompokKeahlian, KelompokKeahlian];
};

export const dataPortofolio: DataPortofolio = {
  seo: {
    judul: "Dedi Nugroho | Web Developer dan Freelancer",
    deskripsi:
      "Portofolio Dedi Nugroho, web developer freelance di Indonesia. Lihat proyek web app, desain UI, dan otomatisasi yang sudah dikerjakan.",
    urlSitus: "https://dedi-portfolio-web.vercel.app",
  },
  profil: {
    nama: "Dedi Nugroho",
    status: "Tersedia untuk proyek freelance",
    headline: "Web app dan otomatisasi yang rapi, dibangun untuk bisnis kecil.",
    paragrafHero:
      "Saya Dedi Nugroho, mengerjakan website, aplikasi web, dan alur kerja otomatis untuk usaha di Indonesia. Lihat proyek saya atau langsung hubungi lewat WhatsApp.",
    perkenalan: [
      "Saya Dedi Nugroho, web developer freelance dari Bandung. Sebagian besar klien saya adalah usaha kecil: katering, klinik, koperasi, dan toko yang masih mencatat pesanan lewat chat dan buku tulis.",
      "Saya mulai dari masalah yang paling sering bikin repot, lalu membangun alat yang cukup sederhana untuk dipakai tim Anda setiap hari. Setelah selesai, saya tetap bisa dihubungi untuk perbaikan dan penyesuaian.",
    ],
    ajakanKontak:
      "Ceritakan singkat usaha Anda dan bagian mana yang ingin dirapikan. Saya biasanya membalas di hari yang sama, paling lambat keesokan harinya.",
    emailKontak: "halo@dedinugroho.dev",
    namaFileCv: "cv-dedi-nugroho.pdf",
  },
  whatsapp: {
    nomor: "6281234567890",
    pesanPembuka: "Halo Dedi, saya tertarik dengan layanan freelance Anda.",
  },
  mediaSosial: {
    github: "https://github.com/dedinugroho",
    linkedin: "https://linkedin.com/in/dedinugroho",
  },
  proyek: [
    {
      id: "katering-ratih",
      nomor: 1,
      judul: "Sistem Pemesanan Katering Dapur Bu Ratih",
      kategori: "Web App",
      deskripsi:
        "Formulir pesanan harian untuk katering rumahan. Pesanan masuk dalam satu rekap yang tersusun setiap pagi.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      studiKasus: {
        masalah:
          "Pesanan masuk lewat chat pribadi dan grup, sehingga sering tercecer. Bu Ratih menyalin pesanan ke buku setiap malam dan beberapa kali ada menu yang terlewat.",
        solusi:
          "Saya membuat formulir pesanan sederhana yang bisa dibuka dari tautan WhatsApp. Semua pesanan tersimpan di satu tempat dan dirangkum per tanggal kirim.",
        hasil:
          "Rekap pesanan tersusun setiap pagi tanpa salin manual. Tim dapur langsung tahu jumlah porsi per menu sebelum mulai memasak.",
      },
      linkDemo: "https://example.com/katering-ratih",
      linkSourceCode: "https://github.com/dedinugroho/katering-ratih",
    },
    {
      id: "koperasi-sumber-rejeki",
      nomor: 2,
      judul: "Ulang Desain Aplikasi Koperasi Tani Sumber Rejeki",
      kategori: "Desain UI",
      deskripsi:
        "Desain ulang aplikasi simpan pinjam untuk anggota koperasi tani. Fokus pada huruf besar, menu sedikit, dan alur setoran yang jelas.",
      tags: ["Figma", "Tailwind CSS"],
      studiKasus: {
        masalah:
          "Banyak anggota koperasi berusia di atas 50 tahun dan kesulitan membaca menu aplikasi lama yang padat dan berhuruf kecil.",
        solusi:
          "Saya menyusun ulang navigasi menjadi empat menu utama, memperbesar ukuran huruf, dan membuat alur setoran tiga langkah yang diuji langsung bersama pengurus.",
        hasil:
          "Pengurus memakai desain baru sebagai acuan pengembangan versi berikutnya, lengkap dengan komponen Tailwind CSS yang siap dipakai tim pengembang mereka.",
      },
      linkSourceCode: "https://github.com/dedinugroho/koperasi-sumber-rejeki-ui",
    },
    {
      id: "klinik-sehat-ceria",
      nomor: 3,
      judul: "Pengingat Tagihan Otomatis untuk Klinik Sehat Ceria",
      kategori: "Otomatisasi",
      deskripsi:
        "Alur otomatis yang mengirim pengingat tagihan lewat WhatsApp. Data tagihan dibaca langsung dari Google Sheets milik klinik.",
      tags: ["n8n", "Google Sheets", "WhatsApp API"],
      studiKasus: {
        masalah:
          "Staf administrasi mengirim pengingat tagihan satu per satu setiap akhir bulan, sehingga pekerjaan lain sering tertunda.",
        solusi:
          "Saya membangun alur n8n yang membaca daftar tagihan dari Google Sheets, lalu mengirim pesan WhatsApp sesuai tanggal jatuh tempo.",
        hasil:
          "Pengingat terkirim otomatis setiap pagi. Staf cukup memeriksa kolom status di Google Sheets untuk melihat pesan yang sudah terkirim.",
      },
    },
    {
      id: "stok-toko-bangunan",
      nomor: 4,
      judul: "Dashboard Stok Toko Bangunan Makmur Jaya",
      kategori: "Web App",
      deskripsi:
        "Dashboard stok barang untuk toko bangunan dengan dua gudang. Pemilik melihat barang yang hampir habis dari HP.",
      tags: ["React", "Node.js", "PostgreSQL"],
      studiKasus: {
        masalah:
          "Pemilik toko harus menelepon penjaga gudang untuk mengecek stok semen dan besi, dan data di dua gudang sering tidak sama.",
        solusi:
          "Saya membuat dashboard web dengan pencatatan barang masuk dan keluar per gudang, serta daftar barang yang stoknya di bawah batas minimum.",
        hasil:
          "Pemilik bisa mengecek stok kedua gudang dari HP dan memesan ulang barang sebelum benar-benar habis.",
      },
      linkDemo: "https://example.com/stok-makmur-jaya",
    },
  ],
  pengalaman: [
    {
      tahun: "2024 - sekarang",
      peran: "Web Developer Freelance",
      instansi: "Mandiri, Bandung",
      deskripsi:
        "Mengerjakan web app, desain antarmuka, dan otomatisasi untuk usaha kecil di Jawa Barat.",
    },
    {
      tahun: "2022 - 2024",
      peran: "Frontend Developer",
      instansi: "PT Kreasi Digital Nusantara, Bandung",
      deskripsi: "Membangun dashboard internal untuk tim operasional.",
    },
    {
      tahun: "2021",
      peran: "Web Developer Magang",
      instansi: "CV Sinar Media Kreatif, Cimahi",
      deskripsi: "Membantu membuat dan merawat website profil perusahaan untuk klien lokal.",
    },
  ],
  keahlian: [
    {
      nama: "Frontend",
      daftar: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    },
    {
      nama: "Backend & Database",
      daftar: ["Node.js", "PostgreSQL", "Prisma", "REST API"],
    },
    {
      nama: "AI & Otomatisasi",
      daftar: ["n8n", "Integrasi API", "Google Apps Script", "Prompt engineering dasar"],
    },
  ],
};
