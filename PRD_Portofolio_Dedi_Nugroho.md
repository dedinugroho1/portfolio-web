# Portofolio Dedi Nugroho

---

## 1. Ringkasan & Tujuan Aplikasi
- **Nama Aplikasi**: Portofolio Dedi Nugroho
- **Penjelasan Singkat**: Website portofolio satu halaman untuk web developer dan freelancer Indonesia. Calon klien melihat proyek terbaik, memahami pengalaman dan keahlian, lalu menghubungi pemilik lewat WhatsApp.
- **Masalah yang Diselesaikan**:
  - Calon klien sulit menilai kualitas kerja freelancer hanya dari percakapan awal, sehingga perlu melihat studi kasus proyek nyata.
  - Calon klien perlu tahu masalah apa yang pernah diselesaikan, bukan hanya daftar teknologi.
  - Pemilik ingin mengubah konten (proyek, pengalaman, nomor WhatsApp) tanpa menyentuh banyak file dan tanpa database.
  - Proses menghubungi freelancer harus cepat dan langsung ke WhatsApp, kanal yang biasa dipakai klien di Indonesia.
- **Pengguna Aplikasi**:
  - Calon klien: membuka website, memfilter dan membaca proyek, melihat pengalaman dan keahlian, lalu mengirim pesan lewat form atau tombol WhatsApp.
  - Pemilik website (Dedi Nugroho): mengedit satu file data untuk memperbarui profil, proyek, pengalaman, keahlian, nomor WhatsApp, dan tautan media sosial, lalu mendeploy ke Vercel.
- **Target Keberhasilan**:
  - Pengunjung dapat membuka WhatsApp dengan pesan tersusun dari halaman Beranda dalam 2 klik (asumsi).
  - Pemilik dapat mengganti nomor WhatsApp dan satu proyek hanya dengan mengedit satu file data, tanpa mengubah komponen tampilan (asumsi).
  - Seluruh halaman tampil benar pada lebar layar HP dan desktop, serta mode terang dan gelap (asumsi).

---

## 2. Batasan Pembuatan Sistem (Versi Awal MVP)

### Yang Dikerjakan:
- Navbar sticky dengan menu Proyek, Tentang, Keahlian, Kontak, dan nama pemilik sebagai tautan ke Beranda (asumsi: nama di navbar).
- Tombol ganti mode terang/gelap di navbar.
- Menu HP yang rapi (tombol menu, panel tautan, tertutup otomatis setelah tautan dipilih).
- Hero rata kiri: status "Tersedia untuk proyek freelance", headline singkat, tombol "Lihat Proyek" dan "Hubungi via WhatsApp".
- Proyek Pilihan dengan filter kategori: Semua, Web App, Desain UI, Otomatisasi.
- Grid proyek 2 kolom (pada layar sempit menjadi 1 kolom, lihat Asumsi): setiap kartu berisi nomor urut, judul, deskripsi 1 sampai 2 kalimat, dan maksimal 3 tag teknologi.
- Klik kartu proyek membuka pop-up studi kasus berisi Masalah, Solusi, dan Hasil.
- Pop-up berisi tombol Lihat Demo dan Source Code.
- Tentang & Pengalaman: perkenalan singkat dan riwayat pengalaman per tahun.
- Tombol Unduh CV pada bagian Tentang.
- Keahlian dalam 3 kelompok (Frontend, Backend & Database, AI & Otomatisasi) berupa daftar teks.
- Form Kontak dengan field Nama, Jenis Proyek, dan Pesan.
- Kirim form membuka WhatsApp dengan pesan tersusun rapi (tidak ada pengiriman ke server).
- Footer 1 baris: nama, tautan GitHub, tautan LinkedIn, dan Email.
- Seluruh konten (profil, proyek, pengalaman, keahlian, nomor WhatsApp, tautan media sosial) berada dalam satu file data.
- Hosting gratis di Vercel.

### Yang Tidak Dikerjakan di Versi Awal:
- Database dan penyimpanan data di server.
- Login, registrasi, dan area admin. Pemilik mengubah konten lewat file data.
- Semua fitur di luar daftar Yang Dikerjakan.

### Asumsi & Pertanyaan Terbuka:
- **Asumsi**:
  - Nomor WhatsApp contoh di file data adalah 6281234567890 (nomor dummy). Pemilik wajib mengganti dengan nomor asli.
  - Tautan GitHub, LinkedIn, dan Email di file data memakai contoh: github.com/dedinugroho, linkedin.com/in/dedinugroho, dan halo@dedinugroho.dev. Pemilik wajib mengganti dengan tautan asli.
  - Nama proyek, deskripsi, tag, dan studi kasus adalah data dummy realistis. Pemilik mengganti dengan proyek nyata.
  - Mode tampilan saat pertama dibuka mengikuti pengaturan perangkat (sesuai pilihan user). Pilihan manual dari tombol tema disimpan di localStorage browser agar tidak hilang saat halaman dimuat ulang. Tidak ada data yang dikirim ke server.
  - Nama pemilik ditampilkan di navbar sebagai tautan ke Beranda.
  - Pilihan Jenis Proyek pada form berupa dropdown dengan isi: Web App, Desain UI, Otomatisasi, dan Lainnya. Nilai ini mengikuti kategori filter proyek, ditambah Lainnya.
  - Validasi form: Nama wajib diisi, panjang 2 sampai 60 karakter. Jenis Proyek wajib dipilih. Pesan wajib diisi, panjang 10 sampai 1000 karakter.
  - Pop-up studi kasus tertutup lewat tombol silang, tombol Esc, atau klik area di luar pop-up.
  - Pada layar sempit di bawah 768px, grid proyek tampil 1 kolom. Grid 2 kolom berlaku pada layar 768px ke atas.
  - Tombol Lihat Demo dan Source Code membuka tautan di tab baru. Jika data proyek tidak memiliki tautan demo, tombol tersebut disembunyikan.
  - File CV disimpan di folder public dengan nama cv-dedi-nugroho.pdf sebagai placeholder. Pemilik mengganti file ini dengan CV asli.
  - Mode gelap memakai teks #121211 di atas tombol aksen #E05A3F agar kontras memenuhi WCAG AA (teks putih hanya menghasilkan sekitar 3,7:1 di mode gelap).
  - Font dimuat dengan next/font/google sehingga tidak perlu tautan font eksternal.
  - Kontak tidak menyimpan data pengunjung. Setelah pesan dibuka di WhatsApp, form dikosongkan.
  - Judul, deskripsi singkat, dan kalimat headline Beranda ditulis sebagai contoh dan dapat diganti pemilik di file data.
- **Pertanyaan Terbuka**:
  - Apakah Dedi sudah memiliki file CV (PDF) asli untuk tombol Unduh CV, atau perlu menggunakan placeholder dulu?
  - Apa nomor WhatsApp, tautan GitHub, tautan LinkedIn, dan alamat email asli yang akan dipakai?
  - Apa daftar proyek nyata beserta judul, deskripsi, tag, studi kasus, dan tautan demo atau source code-nya?
  - Apa isi riwayat pengalaman per tahun dan perkenalan singkat yang akan ditampilkan?
  - Apakah ada lampiran desain atau gambar acuan yang belum tersampaikan dalam teks? Tidak ada lampiran yang disebut dalam ide.

---

## 3. Daftar Halaman & Struktur Menu (Pages & Routing)

### A. Area Publik (Tanpa Login)
- `/` (Beranda Satu Halaman): Berisi seluruh bagian website yang tampil berurutan dalam satu halaman, dengan navigasi lewat tautan jangkar.
  - `#beranda` (Hero): status tersedia untuk freelance, headline singkat, tombol Lihat Proyek (menuju `#proyek`) dan Hubungi via WhatsApp (membuka tautan WhatsApp).
  - `#proyek` (Proyek Pilihan): filter kategori, grid proyek 2 kolom, dan pop-up studi kasus saat kartu diklik.
  - `#tentang` (Tentang & Pengalaman): perkenalan singkat, riwayat pengalaman per tahun, dan tombol Unduh CV.
  - `#keahlian` (Keahlian): tiga kelompok keahlian berupa daftar teks.
  - `#kontak` (Kontak): form Nama, Jenis Proyek, dan Pesan yang membuka WhatsApp saat dikirim.
  - Footer (di seluruh halaman): nama, GitHub, LinkedIn, dan Email.

Tidak ada halaman lain. Halaman terpisah seperti Tentang, FAQ, atau Blog tidak dibuat karena tidak diminta.

---

## 4. Pedoman UI/UX & Design System
- **Skema Warna**:
  - Mode terang: latar #F8F7F4, permukaan #FFFFFF, teks #18181B, teks sekunder #52525B, garis #E4E4E7.
  - Mode gelap: latar #121211, permukaan #1C1C1A, teks #F4F4F0, teks sekunder #A1A1AA, garis #2C2C2A.
  - Warna utama (primer): #C84B31. Skala turunan dari hue yang sama:
    - 50: #FCF1EE (latar lembut, badge)
    - 100: #F7DCD5
    - 200: #EFB9AC
    - 300: #E38F7A
    - 400: #D86A50
    - 500: #C84B31 (tombol utama, tab aktif, fokus input, aksen penting)
    - 600: #B0402A (hover tombol utama)
    - 700: #8F3422
    - 800: #6E2819
    - 900: #4D1B11
  - Aksen mode gelap: #E05A3F, hover #E8735A, dengan teks #121211 di atasnya.
  - Teks di atas latar #C84B31 memakai #FFFFFF (kontras sekitar 4,66:1).
  - Warna status (sukses, peringatan, error) hanya dipakai untuk pesan form, bukan untuk dekorasi.
  - Token CSS disimpan di `app/globals.css` sebagai variabel dan dipetakan ke Tailwind melalui `@theme`. Kelas gelap memakai `prefers-color-scheme` untuk default dan kelas `dark` pada elemen html untuk pilihan manual.
- **Tipografi**:
  - Judul: Instrument Serif, tidak bold (font-weight 400).
  - Teks: Plus Jakarta Sans, 400 untuk body dan 600 untuk penekanan kecil.
  - Label, nomor urut, dan tahun: JetBrains Mono.
  - Ukuran: H1 hero desktop sekitar 64px, H2 bagian sekitar 40px, H3 judul kartu sekitar 22px, body 16 sampai 18px dengan line-height sekitar 1.6, label 12 sampai 13px huruf kapital dengan jarak huruf lebar.
  - Lebar baris teks maksimal sekitar 70 karakter.
- **Aturan Komponen**:
  - Sudut: tombol dan input 4px, kartu dan pop-up 6px, tidak ada sudut lebih dari 6px.
  - Pemisah 1px dengan warna garis dari token. Kartu dibedakan dengan garis, bukan bayangan.
  - Tidak ada bayangan tebal. Pop-up boleh memakai bayangan sangat tipis.
  - Tombol utama latar #C84B31 teks putih. Tombol sekunder berupa garis 1px tanpa latar.
  - Hover hanya pada elemen yang bisa diklik: tombol, tautan, kartu proyek, dan item filter.
  - Animasi halus 150 sampai 250ms dengan easing biasa, tanpa efek memantul.
  - Fokus terlihat: outline 2px #C84B31 dengan offset 2px.
- **Nuansa & Vibe**: Katalog studio desain Swiss yang rapi, dengan huruf serif besar, garis tipis, dan ruang kosong yang lega.
- **Gambar & Aset**:
  - Tidak ada foto stok, ilustrasi 3D, atau avatar inisial.
  - Ikon dari lucide-react dengan ukuran kecil (16 sampai 18px), hanya untuk tombol menu, tema, tautan eksternal, dan unduh.
  - Tidak ada gambar proyek di kartu. Pemilik dapat menambah tautan demo sebagai bukti kerja.
  - Teks alternatif wajib untuk ikon yang berdiri sendiri (aria-label pada tombol ikon).
- **Larangan UI**:
  - Jangan memakai gradien warna, gradien teks, atau efek glow neon. Isi tombol dan latar memakai warna solid dari token.
  - Jangan menambah warna aksen kedua. Warna lain hanya untuk status form.
  - Jangan memakai blob blur, efek glassmorphism, atau latar transparan berkabut pada navbar atau pop-up.
  - Jangan memakai emoji di UI atau ikon sparkle sebagai penanda.
  - Jangan menyusun proyek sebagai kartu bento tiga kolom penuh ikon.
  - Jangan menampilkan progress bar atau persentase untuk keahlian.
  - Jangan membuat hero rata tengah. Hero harus rata kiri.
  - Jangan memakai kalimat klise seperti "Elevate your digital presence" atau "Passionate Full-Stack Developer".

---

## 5. Pembagian Hak Akses Pengguna
Aplikasi ini bersifat Public Web tanpa login. Seluruh pengunjung memiliki akses publik penuh ke seluruh fitur. Tidak ada peran pengguna terdaftar atau admin di dalam aplikasi. Pemilik mengubah konten melalui file data di repositori kode.

| Menu / Halaman | Publik (Tanpa Login) | Pengguna Terdaftar (Login) | Admin / Pengelola Utama |
| :--- | :---: | :---: | :---: |
| Beranda (Hero) | Ya | Tidak ada | Tidak ada |
| Proyek Pilihan dan Pop-up Studi Kasus | Ya | Tidak ada | Tidak ada |
| Tentang & Pengalaman, Unduh CV | Ya | Tidak ada | Tidak ada |
| Keahlian | Ya | Tidak ada | Tidak ada |
| Kontak (Form ke WhatsApp) | Ya | Tidak ada | Tidak ada |

---

## 6. Alur Kerja dan Fitur Utama

### A. Navbar Sticky & Menu HP
1. **Cara Kerja**:
   - Navbar menempel di bagian atas layar saat halaman digulir dan memuat nama pemilik serta menu Proyek, Tentang, Keahlian, Kontak.
   - Klik menu memindahkan halaman ke bagian yang dituju dengan gulir halus.
   - Pada layar di bawah 768px, menu tersembunyi di balik tombol menu (ikon Menu). Tombol berubah menjadi ikon silang (X) saat panel terbuka.
   - Memilih satu tautan di panel menutup panel dan memindahkan halaman ke bagian tujuan.
2. **Aturan Sistem**:
   - Navbar memakai posisi sticky dengan latar permukaan dan garis bawah 1px.
   - Tombol menu memiliki atribut aria-expanded dan aria-label "Buka menu" atau "Tutup menu".
   - Panel menu terbuka dan tertutup tanpa animasi memantul. Tombol Esc menutup panel.
   - Tautan jangkar yang tersembunyi di balik panel tetap dapat diakses dengan keyboard setelah panel dibuka.
   - Tanpa data dinamis, sehingga tidak ada kondisi error pada navbar.
3. **Kriteria Penerimaan**:
   - Saat halaman digulir ke bawah, maka navbar tetap terlihat di bagian atas layar.
   - Saat lebar layar di bawah 768px dan tombol menu ditekan, maka panel menu tampil berisi empat tautan.
   - Saat salah satu tautan di panel dipilih, maka panel tertutup dan halaman berpindah ke bagian yang dituju.

### B. Tombol Ganti Mode Terang/Gelap
1. **Cara Kerja**:
   - Saat pertama kali dibuka, mode mengikuti pengaturan perangkat pengunjung.
   - Tombol tema di navbar (ikon Matahari atau Bulan) mengganti mode terang dan gelap.
   - Pilihan yang diklik pengunjung disimpan di localStorage browser dan dipakai pada kunjungan berikutnya.
2. **Aturan Sistem**:
   - Urutan prioritas: pilihan manual di localStorage, lalu pengaturan perangkat (prefers-color-scheme).
   - Skrip kecil di head halaman menerapkan kelas tema sebelum konten tampil agar tidak ada kedipan warna.
   - Tombol memiliki aria-label yang menyebut mode tujuan, misalnya "Ganti ke mode gelap".
   - Jika localStorage tidak tersedia (misalnya mode privat tertentu), tema tetap berjalan untuk sesi itu dan tidak menampilkan error.
3. **Kriteria Penerimaan**:
   - Saat perangkat pengunjung berada dalam mode gelap dan halaman pertama kali dibuka, maka halaman tampil dalam mode gelap.
   - Saat tombol tema ditekan, maka warna latar, permukaan, teks, dan garis berganti sesuai mode tujuan.
   - Saat halaman dimuat ulang setelah tema diganti manual, maka halaman tetap memakai pilihan manual tersebut.

### C. Hero (Beranda)
1. **Cara Kerja**:
   - Bagian pertama menampilkan status "Tersedia untuk proyek freelance" dengan titik indikator kecil.
   - Di bawahnya ada headline singkat dan satu paragraf pendek, rata kiri.
   - Tombol Lihat Proyek memindahkan halaman ke bagian Proyek Pilihan.
   - Tombol Hubungi via WhatsApp membuka tautan WhatsApp dengan pesan pembuka umum di tab baru.
2. **Aturan Sistem**:
   - Teks status, headline, dan paragraf diambil dari file data.
   - Tautan WhatsApp dibentuk dari nomor di file data dengan format https://wa.me/NOMOR dan parameter text berisi pesan pembuka "Halo Dedi, saya tertarik dengan layanan freelance Anda."
   - Nomor WhatsApp wajib hanya berisi angka dengan kode negara (misalnya 6281234567890).
   - Tombol Hubungi via WhatsApp memakai aksen utama, tombol Lihat Proyek memakai garis sekunder.
3. **Kriteria Penerimaan**:
   - Saat halaman dibuka, maka status "Tersedia untuk proyek freelance" dan dua tombol tampil rata kiri di bagian pertama.
   - Saat tombol Lihat Proyek ditekan, maka halaman berpindah ke bagian Proyek Pilihan.
   - Saat tombol Hubungi via WhatsApp ditekan, maka tab baru membuka WhatsApp dengan nomor dari file data.

### D. Proyek Pilihan & Filter Kategori
1. **Cara Kerja**:
   - Di atas grid tampil filter Semua, Web App, Desain UI, dan Otomatisasi. Filter aktif berwarna #C84B31 dengan garis bawah.
   - Grid menampilkan kartu proyek sesuai filter yang dipilih.
   - Setiap kartu berisi nomor urut (format 01, 02, dan seterusnya), judul, deskripsi 1 sampai 2 kalimat, dan maksimal 3 tag teknologi.
   - Klik kartu membuka pop-up studi kasus (lihat bagian E).
2. **Aturan Sistem**:
   - Setiap proyek di file data wajib memiliki: id, nomor urut, judul, kategori (salah satu dari Web App, Desain UI, Otomatisasi), deskripsi singkat, maksimal 3 tag, dan studi kasus (masalah, solusi, hasil).
   - Nomor urut ditampilkan mengikuti urutan di file data, dengan format dua digit.
   - Jika kategori filter tidak memiliki proyek, tampil pesan "Belum ada proyek di kategori ini." dan grid kosong.
   - Filter Semua menampilkan seluruh proyek dari file data.
   - Deskripsi lebih dari 2 kalimat atau tag lebih dari 3 dipotong oleh pemilik saat menulis data. Komponen menampilkan maksimal 3 tag dan tidak memotong deskripsi secara otomatis.
   - Grid 2 kolom pada layar 768px ke atas, 1 kolom di bawahnya.
   - Kartu dapat difokus dan diaktifkan dengan keyboard (Enter atau Spasi).
3. **Kriteria Penerimaan**:
   - Saat filter Web App dipilih, maka hanya proyek berkategori Web App yang tampil dan filter aktif tampil berwarna #C84B31.
   - Saat kategori tanpa proyek dipilih, maka pesan "Belum ada proyek di kategori ini." tampil.
   - Saat kartu proyek ditekan, maka pop-up studi kasus dari proyek tersebut terbuka.

### E. Pop-up Studi Kasus
1. **Cara Kerja**:
   - Pop-up tampil di atas halaman dengan latar gelap transparan.
   - Isi pop-up: judul proyek, kategori, lalu tiga bagian berurutan: Masalah, Solusi, dan Hasil.
   - Di bagian bawah ada tombol Lihat Demo dan Source Code.
   - Pengunjung menutup pop-up lewat tombol silang, tombol Esc, atau klik area di luar pop-up.
2. **Aturan Sistem**:
   - Setiap proyek wajib memiliki teks untuk Masalah, Solusi, dan Hasil. Panjang masing-masing 1 sampai 3 kalimat.
   - Tombol Lihat Demo dan Source Code membuka tautan di tab baru dengan rel noopener noreferrer.
   - Jika proyek tidak memiliki tautan demo atau source code, tombol terkait disembunyikan, bukan dibuat tidak aktif.
   - Saat pop-up terbuka, fokus pindah ke dalam pop-up dan kembali ke kartu saat pop-up tertutup.
   - Saat pop-up terbuka, gulir latar belakang dikunci.
   - Pop-up tidak memakai animasi memantul. Transisi masuk dan keluar hanya fade halus 150 sampai 200ms.
3. **Kriteria Penerimaan**:
   - Saat kartu proyek ditekan, maka pop-up menampilkan judul, Masalah, Solusi, dan Hasil proyek tersebut.
   - Saat tombol Lihat Demo ditekan, maka tautan demo proyek terbuka di tab baru.
   - Saat tombol Esc ditekan atau tombol silang diklik, maka pop-up tertutup dan fokus kembali ke kartu proyek.

### F. Tentang & Pengalaman (Termasuk Unduh CV)
1. **Cara Kerja**:
   - Bagian Tentang menampilkan perkenalan singkat dan tombol Unduh CV.
   - Di bawahnya tampil riwayat pengalaman per tahun, diurutkan dari tahun terbaru.
   - Tombol Unduh CV mengunduh file PDF CV.
2. **Aturan Sistem**:
   - Setiap item pengalaman wajib memiliki tahun (format JetBrains Mono), peran atau jabatan, nama instansi atau klien, dan satu kalimat deskripsi.
   - Tahun dapat berupa rentang (misalnya 2022 sampai 2024) atau tahun tunggal.
   - Tombol Unduh CV mengarah ke file public/cv-dedi-nugroho.pdf dengan atribut download.
   - Jika file CV tidak ditemukan, unduhan gagal dan browser menampilkan kesalahan bawaan. Tidak ada pesan khusus karena tidak ada server.
3. **Kriteria Penerimaan**:
   - Saat bagian Tentang tampil, maka perkenalan singkat dan riwayat pengalaman terurut dari tahun terbaru.
   - Saat tombol Unduh CV ditekan, maka file PDF CV terunduh ke perangkat pengunjung.
   - Setiap tahun pengalaman tampil dengan font JetBrains Mono.

### G. Keahlian
1. **Cara Kerja**:
   - Bagian Keahlian menampilkan tiga kelompok: Frontend, Backend & Database, dan AI & Otomatisasi.
   - Setiap kelompok berupa judul kecil dan daftar teks keahlian.
2. **Aturan Sistem**:
   - Data keahlian di file data berupa tiga kelompok, masing-masing berisi nama kelompok dan daftar teks.
   - Jumlah kelompok tetap tiga. Jumlah item per kelompok bebas, disarankan tidak melebihi 8 agar tampilan tetap rapi (catatan pemilik, bukan fitur).
   - Tidak ada progress bar, persentase, atau bintang penilaian.
   - Tampilan berupa daftar teks dengan garis pemisah 1px.
3. **Kriteria Penerimaan**:
   - Saat bagian Keahlian tampil, maka tiga kelompok tampil berurutan sesuai file data.
   - Saat item keahlian dilihat, maka tidak ada progress bar atau persentase di sampingnya.
   - Saat menu Keahlian dipilih di navbar, maka halaman berpindah ke bagian Keahlian.

### H. Kontak (Form ke WhatsApp)
1. **Cara Kerja**:
   - Form berisi field Nama (teks), Jenis Proyek (dropdown), dan Pesan (area teks).
   - Saat tombol Kirim ditekan dan semua field valid, tab baru membuka WhatsApp dengan pesan yang sudah tersusun.
   - Setelah WhatsApp dibuka, form dikosongkan.
2. **Aturan Sistem**:
   - Nama wajib diisi, 2 sampai 60 karakter.
   - Jenis Proyek wajib dipilih dari daftar: Web App, Desain UI, Otomatisasi, Lainnya.
   - Pesan wajib diisi, 10 sampai 1000 karakter.
   - Pesan error muncul di bawah field terkait dan field pertama yang salah mendapat fokus.
   - Format pesan WhatsApp:
     - Baris 1: "Halo Dedi, saya [Nama]."
     - Baris 2: "Jenis proyek: [Jenis Proyek]."
     - Baris 3: "Pesan:"
     - Baris 4 dan seterusnya: isi pesan.
   - Teks pesan dikodekan dengan encodeURIComponent sebelum dimasukkan ke tautan https://wa.me/NOMOR?text=....
   - Nomor WhatsApp diambil dari file data.
   - Tidak ada data yang dikirim ke server dan tidak disimpan di localStorage.
   - Jika tombol Kirim ditekan dua kali dengan cepat, hanya satu tab WhatsApp yang dibuka (tombol nonaktif selama proses).
   - Pop-up blocker browser dapat menghalangi tab baru. Dalam kondisi itu, pesan error ditampilkan: "Tab WhatsApp tidak terbuka. Izinkan pop-up untuk situs ini, lalu coba lagi."
3. **Kriteria Penerimaan**:
   - Saat Nama kosong dan tombol Kirim ditekan, maka pesan error "Nama wajib diisi." tampil dan WhatsApp tidak dibuka.
   - Saat semua field valid dan tombol Kirim ditekan, maka tab baru membuka WhatsApp dengan pesan berformat sesuai aturan di atas.
   - Saat form berhasil dikirim, maka semua field kembali kosong.

### I. Footer
1. **Cara Kerja**:
   - Footer tampil di bagian paling bawah dalam satu baris (pada layar sempit boleh turun ke dua baris).
   - Isi: nama pemilik, tautan GitHub, tautan LinkedIn, dan Email.
2. **Aturan Sistem**:
   - Tautan GitHub dan LinkedIn dibuka di tab baru dengan rel noopener noreferrer dan memakai ikon lucide-react kecil.
   - Email memakai tautan mailto: dari file data.
   - Nama, tautan, dan email diambil dari file data.
3. **Kriteria Penerimaan**:
   - Saat footer tampil di layar lebar, maka nama, GitHub, LinkedIn, dan Email berada dalam satu baris.
   - Saat tautan GitHub ditekan, maka profil GitHub dibuka di tab baru.
   - Saat Email ditekan, maka aplikasi surel pengunjung terbuka dengan alamat dari file data.

### J. Satu File Data untuk Seluruh Konten
1. **Cara Kerja**:
   - Pemilik membuka satu file `src/data/portfolio.ts`.
   - Di dalamnya ada profil, nomor WhatsApp, tautan media sosial, daftar proyek, pengalaman, dan keahlian.
   - Setelah diedit, pemilik menjalankan build dan deploy ulang di Vercel.
2. **Aturan Sistem**:
   - Seluruh teks konten yang tampil di halaman berasal dari file data. Tidak ada teks konten yang ditulis langsung di komponen, kecuali label antarmuka (misalnya nama tombol dan pesan error).
   - Tipe data TypeScript di file yang sama dipakai untuk memeriksa struktur saat pemilik mengedit.
   - Nomor WhatsApp hanya berisi angka dengan kode negara.
3. **Kriteria Penerimaan**:
   - Saat nomor WhatsApp di file data diganti dan aplikasi dijalankan ulang, maka tombol WhatsApp dan form Kontak memakai nomor baru.
   - Saat nama proyek di file data diganti, maka judul kartu dan pop-up ikut berubah tanpa mengubah komponen.
   - Saat tipe data dilanggar (misalnya kategori proyek tidak dikenal), maka TypeScript menampilkan kesalahan saat build.

---

## 7. Alur Navigasi & Arsitektur Layout

### Arsitektur Layout (Persisten)
- **Layout Utama (Root Layout)**: Memuat font, skrip tema di head, navbar sticky di bagian atas, dan footer di bagian bawah. Seluruh halaman memakai layout ini.
- **Navbar Sticky**: Nama pemilik, tautan Proyek, Tentang, Keahlian, Kontak, tombol tema, dan tombol menu HP.
- **Footer**: Nama, GitHub, LinkedIn, dan Email dalam satu baris.
- **Halaman Beranda**: Berisi bagian Hero, Proyek Pilihan, Tentang & Pengalaman, Keahlian, dan Kontak secara berurutan.
- **Pop-up Studi Kasus**: Lapisan di atas halaman, dipicu dari kartu proyek, bukan halaman terpisah.

### Bagan Alur (Flowchart)
```mermaid
flowchart TD
    A[Pengunjung membuka website] --> B[Beranda: Hero]
    B --> C{Pilih aksi}
    C --> D[Lihat Proyek: Proyek Pilihan]
    C --> E[Hubungi via WhatsApp: tab WhatsApp]
    D --> F{Filter kategori}
    F --> G[Klik kartu proyek]
    G --> H[Pop-up studi kasus]
    H --> I[Lihat Demo / Source Code]
    C --> J[Tentang & Pengalaman]
    J --> K[Unduh CV]
    C --> L[Keahlian]
    C --> M[Kontak: isi form]
    M --> N{Form valid?}
    N -- Tidak --> M
    N -- Ya --> O[Tab WhatsApp dengan pesan tersusun]
```

---

## 8. Kebutuhan Non-Fungsional (SEO, Keamanan, & Performa)
- **SEO**:
  - Title halaman: "Dedi Nugroho | Web Developer dan Freelancer" (judul dari file data).
  - Meta description: "Portofolio Dedi Nugroho, web developer freelance di Indonesia. Lihat proyek web app, desain UI, dan otomatisasi yang sudah dikerjakan." (contoh, dapat diganti di file data).
  - Open Graph: judul, deskripsi, dan gambar pratinjau sederhana untuk halaman Beranda. Gambar pratinjau memakai teks nama pemilik di latar solid, bukan foto stok.
  - Tag heading: satu H1 (nama atau headline hero), H2 per bagian, H3 untuk judul kartu dan kelompok keahlian.
  - Atribut lang="id" pada elemen html.
- **Keamanan**:
  - Tidak ada server dan tidak ada data pengunjung yang disimpan.
  - Input form divalidasi di browser dan teks ditampilkan melalui escape bawaan React (tanpa innerHTML).
  - Tautan eksternal memakai target _blank dengan rel noopener noreferrer.
  - Pesan WhatsApp dikodekan dengan encodeURIComponent sehingga karakter khusus tidak merusak tautan.
- **Larangan Keamanan Palsu**:
  - Jangan mengklaim form aman dari spam. Tidak ada rate limit karena tidak ada server. Pemilik menerima pesan langsung di WhatsApp.
  - Jangan menulis tanda "terverifikasi" atau klaim keamanan mutlak pada form atau footer.
  - Jangan menyimpan data kontak pengunjung di localStorage, cookie, atau layanan pihak ketiga.
  - Jangan menaruh kunci API atau kredensial apa pun di kode, karena aplikasi tidak memerlukannya.
  - Jangan menampilkan nomor WhatsApp atau email dalam bentuk gambar untuk menghindari pengumpulan otomatis. Nomor tampil sebagai teks dan tautan.
- **Aksesibilitas**:
  - Kontras teks minimal WCAG AA: teks #18181B di atas #F8F7F4 dan teks #F4F4F0 di atas #121211 memenuhi 4,5:1. Teks sekunder #52525B di atas latar terang juga memenuhi standar.
  - Setiap input memiliki label yang terhubung (htmlFor dan id), dan pesan error terhubung dengan aria-describedby.
  - Navigasi keyboard: seluruh tautan, filter, kartu proyek, pop-up, dan tombol dapat dijangkau dengan Tab. Fokus terlihat dengan outline 2px #C84B31.
  - Pop-up memakai peran dialog (role="dialog", aria-modal="true") dengan judul yang terhubung.
  - Ikon tanpa teks memiliki aria-label. Ikon dekoratif memakai aria-hidden.
  - Tidak ada gambar konten yang memerlukan teks alternatif karena tidak ada foto.
- **Performa**:
  - Font dimuat dengan next/font sehingga file font disimpan dan dilayani dari domain yang sama.
  - Komponen pop-up dimuat hanya saat diperlukan (dynamic import) bila hasil build menunjukkan ukuran bundle besar.
  - Ikon dari lucide-react diimpor per ikon, tidak seluruh paket.
  - Tidak ada animasi berat. Animasi dinonaktifkan untuk pengguna dengan prefers-reduced-motion.
- **Risiko & Perlindungan Data**:
  - Tidak ada data sensitif yang disimpan aplikasi.
  - Data pribadi yang dikirim pengunjung (nama dan pesan) hanya berpindah ke WhatsApp milik pemilik. Aplikasi tidak menyimpannya.
  - Risiko: nomor WhatsApp dan email tampil publik dan dapat menerima pesan spam. Perlindungan minimum: pemilik dapat mengganti nomor di file data jika diperlukan.
  - Risiko: tautan GitHub, LinkedIn, dan demo dapat berubah. Perlindungan: pemilik memperbarui file data.

---

## 9. Panduan Bahasa, Copywriting, & Data Dummy
- **Gaya Bahasa**: Profesional, lugas, dan membumi, memakai kata "saya" dari sudut pandang Dedi Nugroho di bagian Tentang dan Kontak, serta "Anda" untuk calon klien.
- **Larangan Copywriting**:
  - Jangan memakai kata pengisi seperti "revolusioner", "seamless", "unlock", "elevate", "unleash", "solusi terbaik", "era digital", "kelas dunia", atau "canggih".
  - Jangan memakai kalimat klise seperti "Elevate your digital presence" atau "Passionate Full-Stack Developer".
  - Jangan memakai tanda pisah panjang (em-dash atau en-dash) di judul, tombol, label, atau body. Gunakan koma, titik dua, kurung, atau kalimat baru.
  - Jangan menulis angka palsu yang terlihat presisi seperti "99,9% klien puas" atau "50+ proyek selesai" tanpa data nyata.
  - Jangan menulis testimoni karangan atau logo "Dipercaya oleh" tanpa kerja sama nyata.
  - Jangan memakai nama generik seperti "John Doe" atau avatar inisial.
- **Contoh Teks Kunci**:
  - Status Hero: "Tersedia untuk proyek freelance"
  - Headline Hero: "Web app dan otomatisasi yang rapi, dibangun untuk bisnis kecil."
  - Paragraf Hero: "Saya Dedi Nugroho, mengerjakan website, aplikasi web, dan alur kerja otomatis untuk usaha di Indonesia. Lihat proyek saya atau langsung hubungi lewat WhatsApp."
  - Tombol utama: "Lihat Proyek" dan "Hubungi via WhatsApp"
  - Tombol pop-up: "Lihat Demo" dan "Source Code"
  - Tombol form: "Kirim ke WhatsApp"
  - Pesan kosong filter: "Belum ada proyek di kategori ini."
  - Pesan error Nama: "Nama wajib diisi."
  - Pesan error Pesan: "Pesan wajib diisi, minimal 10 karakter."
  - Pesan error pop-up: "Tab WhatsApp tidak terbuka. Izinkan pop-up untuk situs ini, lalu coba lagi."
  - Pesan sukses form: "Pesan siap dikirim. WhatsApp sudah dibuka di tab baru."
- **Instruksi Data Dummy**: JANGAN PERNAH MENGGUNAKAN "Lorem Ipsum". Selalu gunakan data dummy berbahasa Indonesia yang relevan dengan konteks aplikasi.
  - Pemilik: Dedi Nugroho, freelancer web developer, kota Bandung.
  - Proyek contoh 1 (Web App, tag: Next.js, TypeScript, PostgreSQL): "Sistem Pemesanan Katering Dapur Bu Ratih". Masalah: pesanan lewat chat sering tercecer. Solusi: formulir pesanan dan rekap harian. Hasil: rekap pesanan tersusun setiap pagi.
  - Proyek contoh 2 (Desain UI, tag: Figma, Tailwind CSS): "Ulang Desain Aplikasi Koperasi Tani Sumber Rejeki".
  - Proyek contoh 3 (Otomatisasi, tag: n8n, Google Sheets, WhatsApp API): "Pengingat Tagihan Otomatis untuk Klinik Sehat Ceria".
  - Pengalaman: 2022 sampai 2024, Frontend Developer, PT Kreasi Digital Nusantara, Bandung. Deskripsi: membangun dashboard internal untuk tim operasional.
  - Keahlian Frontend: React, Next.js, TypeScript, Tailwind CSS.
  - Keahlian Backend & Database: Node.js, PostgreSQL, Prisma.
  - Keahlian AI & Otomatisasi: n8n, integrasi API, prompt engineering dasar.

---

## 10. Fondasi Teknis (Untuk Tim Pengembang / Programmer & AI)
- **Bahasa & Framework**: Next.js (App Router), TypeScript, Tailwind CSS, dan lucide-react untuk ikon kecil. Versi mengikuti yang sudah terpasang di proyek (tidak ada setup ulang). Semua perintah dijalankan dengan bun.
- **Tampilan Antarmuka (UI)**: Tailwind CSS dengan token warna dan font dari Bab 4 melalui `@theme` di `app/globals.css`. Ikon dari lucide-react (ukuran 16 sampai 18px). Tidak memakai library komponen UI tambahan.
- **Autentikasi**: Tidak ada (tanpa login).
- **Database**: Tidak ada (tanpa database). Seluruh konten berada di `src/data/portfolio.ts`. Penyimpanan browser hanya localStorage untuk pilihan tema.
- **Larangan Kode**:
  - Jangan membuat abstraksi, hook, atau lapisan pembantu yang hanya dipakai satu kali. Tulis kode langsung di komponen tempat dipakai.
  - Jangan menambah library baru di luar Next.js, Tailwind CSS, dan lucide-react. Dilarang menambah library animasi, library form, atau library pop-up.
  - Jangan meninggalkan TODO, kode mati, data mock di luar file data, console.log debug, atau fungsi palsu yang selalu berhasil.
  - Jangan menelan error. Jika localStorage gagal diakses, tangkap error dengan try/catch yang jelas dan tetap jalankan tema untuk sesi itu.
  - Jangan memakai tipe any atau mematikan aturan lint dan typecheck.
  - Jangan menulis komentar yang hanya mengulang isi kode.
  - Jangan menyalin blok kode yang sama di beberapa komponen. Satu fungsi pembentuk tautan WhatsApp dipakai di Hero dan Kontak.

### Struktur Skema Database Nyata
Tidak ada database. Struktur data konten didefinisikan sebagai tipe TypeScript di file data berikut:
```typescript
// src/data/portfolio.ts

export type KategoriProyek = "Web App" | "Desain UI" | "Otomatisasi";

export type Proyek = {
  id: string;
  nomor: number;
  judul: string;
  kategori: KategoriProyek;
  deskripsi: string;
  tags: [string] | [string, string] | [string, string, string] | string[];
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
  profil: {
    nama: string;
    status: string;
    headline: string;
    paragrafHero: string;
    perkenalan: string;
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
  keahlian: KelompokKeahlian[];
};

export const dataPortofolio: DataPortofolio = {
  profil: {
    nama: "Dedi Nugroho",
    status: "Tersedia untuk proyek freelance",
    headline: "Web app dan otomatisasi yang rapi, dibangun untuk bisnis kecil.",
    paragrafHero: "Saya mengerjakan website, aplikasi web, dan alur kerja otomatis untuk usaha di Indonesia.",
    perkenalan: "Saya Dedi Nugroho, web developer freelance dari Bandung.",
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
      deskripsi: "Formulir pesanan harian untuk katering rumahan. Pesanan masuk dalam satu rekap yang tersusun setiap pagi.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      studiKasus: {
        masalah: "Pesanan lewat chat sering tercecer dan sulit direkap.",
        solusi: "Formulir pesanan sederhana dengan rekap harian otomatis.",
        hasil: "Rekap pesanan tersusun setiap pagi tanpa salin manual.",
      },
      linkDemo: "https://example.com/katering-ratih",
      linkSourceCode: "https://github.com/dedinugroho/katering-ratih",
    },
  ],
  pengalaman: [
    {
      tahun: "2022 - 2024",
      peran: "Frontend Developer",
      instansi: "PT Kreasi Digital Nusantara, Bandung",
      deskripsi: "Membangun dashboard internal untuk tim operasional.",
    },
  ],
  keahlian: [
    { nama: "Frontend", daftar: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { nama: "Backend & Database", daftar: ["Node.js", "PostgreSQL", "Prisma"] },
    { nama: "AI & Otomatisasi", daftar: ["n8n", "Integrasi API", "Prompt engineering dasar"] },
  ],
};
```

### Variabel Lingkungan (`.env.example`)
```env
# Tidak ada
```

### Panduan README
- Satu kalimat tentang apa aplikasi ini, yaitu website portofolio satu halaman untuk web developer freelance.
- Fitur utama sama dengan Bab 2 Yang Dikerjakan, ditulis ringkas dan tanpa emoji.
- Cara menjalankan lokal dalam 3 sampai 5 langkah: `bun install`, `bun dev`, lalu buka alamat lokal di browser. Tidak ada variabel lingkungan yang perlu diisi.
- Cara mengubah konten: edit `src/data/portfolio.ts`, lalu jalankan ulang aplikasi.
- Cara deploy: hubungkan repositori ke Vercel dan jalankan deploy. Jangan menulis klaim "production-ready" atau "blazing fast".
- Jangan memakai emoji di judul atau daftar, deretan badge, atau kalimat "Built with love". Jangan mencantumkan fitur atau screenshot yang tidak ada di proyek.

---

## 11. Tahapan Pengerjaan & Task Breakdown (Actionable Work Breakdown Structure)
*Daftar tugas terstruktur dan terurut dengan format checklist markdown agar AI coding assistant (Claude Code atau Cursor, sesuai pilihan pengembang) dapat mengerjakan proyek langkah demi langkah tanpa kehabisan context window.*

### Tahap 1: Fondasi, Design System, & Seluruh Tampilan (Data dari File Data)
*Tujuan: Membangun seluruh antarmuka Beranda secara lengkap dan responsif, memakai data dari `src/data/portfolio.ts`. Seluruh bagian Bab 3 sudah tampil sebelum logika interaktif ditambahkan.*
- [ ] **Task 1.1 (Foundations & Design System)**: Di proyek Next.js yang sudah ada (tanpa setup ulang, gunakan bun), tambahkan token warna light dan dark dari Bab 4 (latar, permukaan, teks, teks sekunder, garis, primer #C84B31 beserta skala 50 sampai 900, aksen gelap #E05A3F) di `app/globals.css` melalui `@theme`. Pasang font Instrument Serif, Plus Jakarta Sans, dan JetBrains Mono dengan next/font/google di `app/layout.tsx`.
- [ ] **Task 1.2 (Data Konten)**: Buat `src/data/portfolio.ts` dengan tipe dan data dummy dari Bab 10 dan Bab 9. Pastikan tipe TypeScript mencegah kategori proyek di luar tiga pilihan.
- [ ] **Task 1.3 (Layout & Navbar Sticky)**: Buat komponen navbar sticky di `app/layout.tsx` dengan nama pemilik dan tautan Proyek, Tentang, Keahlian, Kontak, tombol tema (ikon Matahari dan Bulan, placeholder tombol tanpa logika), dan tombol menu HP (ikon Menu dan X) dengan panel tautan untuk layar di bawah 768px. Ikuti Bab 6 bagian A.
- [ ] **Task 1.4 (Footer)**: Buat footer satu baris di `app/layout.tsx` berisi nama, GitHub, LinkedIn, dan Email dari file data, sesuai Bab 6 bagian I.
- [ ] **Task 1.5 (Hero di `/`)**: Buat bagian `#beranda` di `app/page.tsx` dengan status "Tersedia untuk proyek freelance", headline, paragraf, tombol Lihat Proyek (ke `#proyek`), dan tombol Hubungi via WhatsApp, rata kiri, sesuai Bab 6 bagian C.
- [ ] **Task 1.6 (Proyek Pilihan di `/#proyek`)**: Buat bagian `#proyek` dengan tab filter Semua, Web App, Desain UI, Otomatisasi (tampilan saja, grid menampilkan seluruh proyek), dan grid 2 kolom berisi nomor urut format JetBrains Mono, judul, deskripsi, dan maksimal 3 tag. Ikuti Bab 6 bagian D.
- [ ] **Task 1.7 (Tentang & Pengalaman di `/#tentang`)**: Buat bagian `#tentang` dengan perkenalan singkat, riwayat pengalaman per tahun (JetBrains Mono untuk tahun), dan tombol Unduh CV (tautan ke `/cv-dedi-nugroho.pdf`). Ikuti Bab 6 bagian F.
- [ ] **Task 1.8 (Keahlian di `/#keahlian`)**: Buat bagian `#keahlian` dengan tiga kelompok (Frontend, Backend & Database, AI & Otomatisasi) berupa daftar teks tanpa progress bar. Ikuti Bab 6 bagian G.
- [ ] **Task 1.9 (Kontak di `/#kontak`)**: Buat bagian `#kontak` dengan form Nama, Jenis Proyek (dropdown: Web App, Desain UI, Otomatisasi, Lainnya), dan Pesan, lengkap dengan label, tombol Kirim ke WhatsApp, dan tampilan pesan error. Logika kirim belum dihubungkan di tahap ini.
- [ ] **Task 1.10 (Pop-up Tampilan)**: Buat komponen pop-up studi kasus di `app/page.tsx` (atau komponen terdekat) dengan judul, kategori, bagian Masalah, Solusi, Hasil, dan tombol Lihat Demo serta Source Code. Tampilkan dari proyek pertama sebagai data dummy, lalu buka dari kartu pada Task 2.3.

*Tahap 1 selesai ketika seluruh bagian di Bab 3 tampil lengkap, responsif, dan memakai data dari file data.*

### Tahap 2: Logika Interaktif & Integrasi WhatsApp
*Tujuan: Menghidupkan filter, pop-up, tema, menu HP, dan form kontak tanpa server, memakai localStorage hanya untuk pilihan tema.*
- [ ] **Task 2.1 (Tema Terang/Gelap)**: Tambahkan skrip tema di head layout yang membaca localStorage lalu prefers-color-scheme sebelum render. Hubungkan tombol tema di navbar untuk mengganti mode dan menyimpan pilihan manual. Ikuti Bab 6 bagian B.
- [ ] **Task 2.2 (Filter Proyek)**: Buat state filter pada bagian `#proyek` untuk kategori Semua, Web App, Desain UI, dan Otomatisasi. Tampilkan pesan "Belum ada proyek di kategori ini." jika hasil kosong. Ikuti Bab 6 bagian D.
- [ ] **Task 2.3 (Pop-up Studi Kasus)**: Buka pop-up saat kartu proyek ditekan. Tutup lewat tombol silang, Esc, atau klik di luar. Kunci gulir latar, kelola fokus, dan sembunyikan tombol demo atau source code jika tautannya kosong. Ikuti Bab 6 bagian E.
- [ ] **Task 2.4 (Menu HP)**: Hubungkan panel menu HP agar terbuka, tertutup saat tautan dipilih, dan tertutup dengan Esc. Tambahkan aria-expanded. Ikuti Bab 6 bagian A.
- [ ] **Task 2.5 (Tombol WhatsApp di Hero)**: Bentuk tautan https://wa.me/NOMOR?text=... dari file data dengan encodeURIComponent, lalu pasang pada tombol Hubungi via WhatsApp. Gunakan satu fungsi pembentuk tautan bersama dengan Task 2.6.
- [ ] **Task 2.6 (Form Kontak ke WhatsApp)**: Hubungkan validasi Nama, Jenis Proyek, dan Pesan sesuai aturan Bab 6 bagian H. Saat valid, buka WhatsApp dengan pesan berformat (baris "Halo Dedi, saya [Nama].", "Jenis proyek: [Jenis]", "Pesan:", isi pesan). Kosongkan form setelah dibuka. Tangani pop-up yang diblokir dengan pesan error.

### Tahap 3: Uji, Bersih-Bersih, & Deploy
*Tujuan: Memastikan setiap fitur di Bab 2 berjalan, kode rapi, dan website online di Vercel.*
- [ ] **Task 3.1 (Uji Alur & Perbaikan)**: Uji setiap fitur di Bab 2 Yang Dikerjakan satu per satu: navbar sticky, tombol tema (termasuk mengikuti perangkat dan simpan manual), menu HP, hero, filter, grid, pop-up, Unduh CV, keahlian, form kontak (valid dan tidak valid), dan footer. Perbaiki error dan tampilan responsif pada lebar HP dan desktop.
- [ ] **Task 3.2 (Bersih-Bersih Kode)**: Hapus TODO, kode mati, console.log debug, dan data mock di luar file data. Pastikan tidak ada kunci rahasia di kode. Jalankan `bun run lint` dan typecheck (`bunx tsc --noEmit`).
- [ ] **Task 3.3 (README)**: Tulis README.md sesuai Panduan README di Bab 10 (apa aplikasinya, fitur, cara menjalankan dengan bun, cara mengubah konten di file data, cara deploy). Tidak ada screenshot yang tidak ada di proyek.
- [ ] **Task 3.4 (Build & Deploy)**: Jalankan `bun run build` tanpa error, lalu hubungkan repositori ke Vercel (paket gratis) dan deploy. Pastikan nomor WhatsApp dan tautan media sosial di file data sudah diganti dengan data asli.

---

## 12. Master Starter Prompt (Siap Coding untuk AI Agent)
*Salin prompt di bawah ini ke Claude Code atau Cursor untuk memulai pengerjaan:*
```markdown
Halo! Kamu berperan sebagai Senior Fullstack Architect dan Lead Developer.
Saya ingin menyempurnakan website portofolio "Portofolio Dedi Nugroho" berdasarkan dokumen PRD ini.

Silakan baca file @PRD.md

ATURAN EKSEKUSI (WAJIB DIPATUHI):
1. Proyek Next.js + Tailwind CSS + lucide-react sudah dibuat dengan bun. JANGAN setup ulang. Gunakan bun untuk semua perintah (misalnya bun dev, bun run build, bun run lint).
2. Pahami dokumen PRD secara menyeluruh, lalu kerjakan SELURUH Fase 1 (Tahap 1: Fondasi, Design System, dan seluruh tampilan Beranda dengan data dari src/data/portfolio.ts) dalam satu putaran sampai selesai.
3. Setelah Fase 1 selesai, BERHENTI. Laporkan ringkasan hasil, daftar file yang dibuat atau diubah, dan hal yang perlu diperiksa pemilik. Lalu MENUNGGU konfirmasi saya sebelum memulai Fase 2.
4. Jangan pernah membuat halaman placeholder atau bertuliskan "sedang dalam pengembangan". Setiap bagian di Bab 3 wajib tampil lengkap dengan data dummy.
5. Selalu patuhi tech stack (Next.js App Router, TypeScript, Tailwind CSS, lucide-react), tanpa database dan tanpa login, serta semua konten berada di satu file data.
6. Patuhi Pedoman UI/UX Design System (Bab 4): warna #C84B31 sebagai primer, Instrument Serif untuk judul tanpa bold, Plus Jakarta Sans untuk teks, JetBrains Mono untuk label, nomor, dan tahun, sudut maksimal 6px, dan tanpa gradien, glow, glassmorphism, atau emoji.
7. Patuhi Larangan Kode dan Panduan README (Bab 10), serta Panduan Copywriting (Bab 9). Jangan memakai em-dash atau en-dash di teks UI.

Jika kamu sudah membaca dan memahami PRD, berikan ringkasan singkat pemahamanmu, lalu tanyakan kesiapan saya untuk mulai mengerjakan Fase 1!
```
