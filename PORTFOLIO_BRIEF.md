# Portfolio Brief — rioga.vercel.app

Brief untuk agen coding (Claude Code) yang merombak situs portofolio Rioga Natayudha. Taruh file ini dan `DESIGN.md` di root repo. Disusun 21 Desember 2026.

## 1. Tujuan dan pembaca

Situs punya dua pembaca dengan bobot seimbang:
a. Rekruter dan hiring manager untuk peran Product Manager, Product Owner, dan Business / System Analyst. Mereka membaca 30–60 detik dan mencari bukti: masalah, peran saya, keputusan, hasil.
b. Calon klien freelance yang ingin proses manualnya dijadikan sistem.

Ukuran berhasil:
- Dalam 30 detik di halaman depan, pembaca tahu siapa saya, apa yang saya kerjakan, bukti terkuatnya, dan cara menghubungi saya.
- Tiap studi kasus bisa dipahami dari kotak ringkasan di bagian atasnya tanpa membaca sampai habis.

## 2. Aturan yang tidak boleh dilanggar

- Bahasa situs: Inggris. Laporan ke saya: bahasa Indonesia.
- Fakta hanya dari bagian 3 dan isi repo yang sudah ada. Jangan mengarang angka, hasil, kutipan, klien, atau tanggal. Fakta yang kurang dicatat di daftar "Perlu dari Rioga", lalu lanjut tanpa fakta itu.
- Jangan menulis status yang tidak ada di bagian 3 (misalnya "live", "in production", "used nationwide").
- Jangan menyebut PT Sistem Pelayanan Kesehatan dan Data / SPKD, gaji, penghargaan lomba esai, atau sertifikat Scrum di mana pun.
- Nomor WhatsApp di situs tetap 0851-1136-0711.
- Desain mengikuti `DESIGN.md`. Jangan memakai nama, logo, wordmark, ilustrasi, atau logo pelanggan Mintlify atau merek lain.
- Kerja di branch baru `portfolio-refresh`. Jangan push, merge, atau deploy tanpa saya minta.
- Jangan menambah dependensi berat. Kalau perlu paket baru, sebutkan alasannya dulu.
- Screenshot asli tidak boleh dibuat-buat. Kalau filenya belum ada, pasang placeholder bertuliskan "Screenshot to be added" dan catat di "Perlu dari Rioga".

## 3. Fakta resmi (sumber kebenaran)

**Profil.** Rioga Natayudha. Bachelor of Applied Science (D4), Software Engineering Technology, Universitas Gadjah Mada, lulus November 2026, GPA 3.75/4.00. Berbasis di Jakarta. Posisi: Product Manager dan IT Business Analyst yang mengubah proses manual berbasis kertas menjadi sistem yang benar-benar dipakai tim non-teknis. Sertifikasi: IBM Product Manager Professional Certificate (July 2026), IBM Generative AI for Product Managers (September 2026). Kontak: rioga.work@gmail.com, linkedin.com/in/rioganatayudha, WhatsApp 0851-1136-0711.

**Angka halaman depan.** 5 systems built across 4 projects · 12 people in the largest team led · 120 users in field validation. Lima sistem: sistem operasional Adiwarna, sistem akuntansi Tata Data Global, APPIKS, dashboard BKD, dan SISTER-CAT (dua terakhir dalam satu studi kasus).

**Proyek 1 — PT Adiwarna Pratama** (inspeksi oil & gas, sekitar 40 staf).
- Peran: IT Developer dan analis tunggal (internship, lalu freelance). Jul 2024 – Jan 2026 dalam enam penugasan, ditambah pekerjaan SOP pada Okt 2026. Melapor ke Technical Manager. Stack: Laravel, React, MySQL.
- Yang dikerjakan: menggali kebutuhan dari tim QHSE dan operasional; membangun sistem operasional internal yang mendigitalkan sembilan alur dokumen (antara lain work order, delivery note, purchase requisition, material receiving); deployment, migrasi data, penyiapan workstation; menemukan bahwa kesiapan pengguna, bukan software, yang menghambat digitalisasi gudang, lalu membuat alur Excel sementara dan melatih staf gudang yang belum pernah memakai PC; menulis SOP keamanan data dan 7 formulir mutu untuk audit akreditasi SNI ISO/IEC 17020.
- Hasil: dipakai harian oleh tim QHSE dan kantor pusat. Technical Manager (Agung Pramudya) menilai efisiensi kerja operasional naik hingga 50% sejak sistem dipakai. Contoh yang beliau sebut: mencari dokumen, yang dulu harus mencari berkas, mengecek satu per satu, dan mendatangi penanggung jawabnya. Ini penilaian klien, bukan pengukuran: tulis sebagai "up to 50% more efficient, according to the client's Technical Manager", jangan sebagai hasil ukur.
- Status: in daily use.

**Proyek 2 — Ditjen Pendidikan Tinggi, Kemendikbudristek.**
- Peran: Product Manager (Intern), satu-satunya PM. Sep – Dec 2024.
- Dua produk berskala nasional berjalan paralel: dashboard beban kerja dosen (BKD) dan SISTER-CAT, platform tes sertifikasi berbasis komputer untuk dosen. Tim 12 orang (7 di BKD, 5 di CAT): developer, QA, UI/UX, database engineer.
- Sekitar 400 item backlog dalam 11 sprint di Jira (BKD: 316 task dalam 25 epic). Menulis user story dengan acceptance criteria dan definition of done; menjalankan sprint planning, daily stand-up, sprint review, dan retrospective; melapor langsung ke stakeholder kementerian.
- Status: BKD in use; SISTER-CAT reached staging.

**Proyek 3 — APPIKS** (platform safeguarding sekolah dari riset doktoral, Universitas Negeri Yogyakarta).
- Peran: Product Owner (Freelance), Aug – Nov 2025. Tim 4 orang. Saya memegang backlog, roadmap, delivery, dan validasi lapangan; arah produk ditentukan peneliti.
- 2,5 bulan membangun, lalu validasi lapangan dan pendaftaran hak cipta. 6 peran pengguna, 30+ fitur, akses data dibatasi sehingga guru BK dan wali kelas hanya melihat siswanya sendiri.
- Validasi lapangan: 120 pengguna di 6 SMA, skor 4.1–4.3 dari 5.0.
- Status: validated, not deployed.

**Proyek 4 — Sistem akuntansi untuk PT Tata Data Global** (konsultan akuntansi dan keuangan).
- Peran: Project Manager (Freelance), Jan – Jul 2025: 7-month engagement, 5 months of delivery. Tim 7 orang, sepenuhnya remote.
- 12 modul diterima pada UAT klien. Modul journal tracking mengganti penelusuran manual 7 langkah yang diulang untuk setiap transaksi (satu akun bisa berisi 39 transaksi) dengan satu query yang menampilkan semua transaksi akun itu.
- Pelatihan dan rollout di luar lingkup.
- Status: accepted at UAT.

## 4. Masalah yang sudah diketahui

Temuan dari pembacaan situs pada 21 Des 2026; halaman SISTER dan APPIKS terbaca dari salinan 18 Okt 2026. Periksa ke kode dulu, laporkan mana yang masih ada, lalu perbaiki.

Halaman depan:
- "5 systems delivered end-to-end" tidak cocok dengan 4 studi kasus dan status tiap sistem. Ganti menjadi "5 systems built" dengan keterangan "across 4 projects".
- Tautan CV menunjuk ke `/images/CV-Rioga.pdf` yang usang. Arahkan ke `CV-Rioga-Natayudha.pdf` yang saya taruh di folder publik, lalu hapus file lama.
- Testimoni Adiwarna hanya berbahasa Indonesia. Tampilkan terjemahan Inggris sebagai teks utama dan aslinya di bawahnya.
- Tidak ada contoh kerja nyata di halaman depan.

Semua halaman:
- Elemen gaya gambar teknik ("ABCDEF", "1234", "Detail A" sampai "Detail E", "Drawn by", "Revision", "Rev A") terbaca mesin sebagai isi, sebagian menempel ke judul (contoh: "Detail BBusiness Analysis"). Hapus semuanya; gaya baru mengikuti `DESIGN.md`.
- Tabel "What I'd do differently" mengulang teks yang sama di sel Change dan Reason. Cek apakah ini duplikasi isi atau duplikasi markup desktop/mobile.
- Navigasi terbaca dua kali di sebagian halaman.
- Ajakan penutup "Want the version with the parts I left out?" memberi kesan ada yang disembunyikan. Ganti dengan ajakan yang jelas untuk dua pembaca.

Studi kasus Adiwarna:
- Klaim 50% belum didamaikan dengan pernyataan "no throughput figure" di halaman yang sama. Tulis sesuai bagian 3.
- "Rebuilt rather than migrated" bertentangan dengan "nine workflows moved off Word and the paper archive". Samakan.
- Hanya satu screenshot.

Studi kasus SISTER / BKD / CAT:
- Tidak ada visual.
- Hasil tidak jelas ("delivered complete" sekaligus "went to staging"). Pakai status di bagian 3.
- Hapus klaim yang tidak bisa dibuktikan, misalnya "I never had to re-explain the process".

Studi kasus APPIKS:
- Tidak ada visual; sekitar 1.800 kata.
- "2.5 months" tampak bertentangan dengan "Aug – Nov 2025". Jelaskan: 2,5 bulan membangun, lalu validasi.
- "Sole product owner" vs "the researcher owned the decisions". Tulis sesuai bagian 3.
- Kutipan peneliti hanya berbahasa Indonesia. Tambahkan terjemahan.

Studi kasus akuntansi:
- Judul "Cutting a 39-Step Lookup" salah. Yang benar: penelusuran 7 langkah yang diulang per transaksi.
- Durasi berbeda-beda. Pakai "7-month engagement, 5 months of delivery".
- Caption gambar rusak ("Detail EProcess Digitalization").

## 5. Desain

- `DESIGN.md` adalah satu-satunya acuan visual. Terapkan lewat design token (CSS variables atau konfigurasi tema yang sudah dipakai repo), bukan nilai yang ditulis langsung di komponen.
- Prioritas: mudah dibaca. Ikuti aturan tipografi, kontras, dan aksesibilitas di `DESIGN.md`.
- Tema terang saja.
- Sedikit komponen, tanpa animasi berat, tanpa ornamen yang tidak membawa informasi.
- Pertahankan foto saya dan semua isi yang benar.

## 6. Struktur isi

### Halaman depan (berurutan)
1. **Hero:** pertahankan "I turn paper processes into systems people actually use" atau usulkan maksimal dua alternatif; satu kalimat penjelas; tombol "Download CV" dan "See my work".
2. **Tiga angka bukti** dari bagian 3.
3. **Selected work:** empat kartu proyek sesuai komponen `project-card`.
4. **Dua jalur:** "Hiring for a product or analyst role?" (ke CV dan LinkedIn) dan "Need a manual process turned into a system?" (ke services dan kontak).
5. **Approach** (Discover, Map, Build, Adopt), dipendekkan.
6. **Services** untuk klien freelance, ringkas.
7. **Testimoni Adiwarna:** terjemahan dan asli.
8. **Kontak:** form yang ada, email, WhatsApp, LinkedIn.

### Tiap studi kasus (templat sama)
1. Judul berupa hasil atau keputusan, bukan nama klien saja.
2. Kotak ringkasan (`case-summary`): Problem, My role, What I did, Outcome (satu kalimat masing-masing), plus Team, Timeline, Tools, Status.
3. Tiga angka kunci.
4. Isi 600–900 kata: Context, Problem, Key decisions (dua atau tiga keputusan beserta alasannya), What shipped, Results, What I'd do differently. Rincian panjang masuk ke `<details>`.
5. Minimal tiga bukti visual:
   - **Screenshot asli** dari saya di `public/images/work/<slug>/` (sesuaikan dengan struktur folder publik repo). Yang saya usahakan: Adiwarna (daftar dokumen, form work order, master data), akuntansi (journal tracking, daftar modul), APPIKS (dashboard guru BK, halaman siswa, pengaturan peran). Untuk Kemendikbudristek tanyakan dulu apakah boleh ditampilkan.
   - **Diagram SVG** yang kamu buat dari isi teks: alur as-is dan to-be (Adiwarna, akuntansi), matriks peran dan akses (APPIKS), linimasa sprint (Kemendikbudristek). Caption: "Diagram redrawn for this case study".
   - **Satu contoh user story** dengan acceptance criteria untuk Kemendikbudristek dan APPIKS, berlabel "Illustrative example in the format I used". Tunjukkan drafnya ke saya sebelum dipasang.
6. Penutup: kartu studi kasus berikutnya, tombol "Download CV" dan "Get in touch".

## 7. Mutu teknis

- **Semantik dan aksesibilitas:** sesuai bagian Accessibility di `DESIGN.md`; skip link tetap ada.
- **SEO:** title dan meta description unik per halaman, Open Graph dan Twitter card bergambar, canonical, sitemap.xml, robots.txt, data terstruktur Person di halaman depan.
- **Performa:** gambar format modern dengan ukuran eksplisit dan lazy loading, font dimuat efisien (subset, `font-display: swap`), tanpa JavaScript yang tidak dipakai.
- **Target Lighthouse mobile:** Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+.
- **Responsif** mulai lebar 360px; tabel dan diagram tidak meluber.
- **Form kontak** tetap berfungsi; uji setelah perubahan.

## 8. Tahapan kerja

- **Tahap 0 — Audit, tanpa mengubah apa pun.** Laporkan framework dan struktur, lokasi isi tiap halaman, cara styling sekarang, dan status tiap masalah di bagian 4 (masih ada / sudah tidak ada). Usulkan rencana per tahap beserta file yang disentuh. **BERHENTI** dan tunggu persetujuan.
- **Tahap 1 — Fakta dan inkonsistensi** (bagian 4), tanpa mengubah desain. Tunjukkan ringkasan diff. **BERHENTI.**
- **Tahap 2 — Terapkan `DESIGN.md`:** token, tipografi, tata letak dasar, halaman depan. Jalankan build dan tunjukkan hasilnya. **BERHENTI.**
- **Tahap 3 — Templat studi kasus** dan keempat halamannya, termasuk diagram dan placeholder screenshot. Tunjukkan draf contoh user story sebelum dipasang. **BERHENTI.**
- **Tahap 4 — Mutu teknis** (bagian 7). Jalankan lint, build, dan Lighthouse bila tersedia; laporkan skornya.
- **Tahap 5 — Pemeriksaan akhir.** Cocokkan setiap angka, tanggal, jabatan, dan nama di situs dengan bagian 3; laporkan dalam tabel (halaman, klaim, cocok / tidak). Berikan daftar "Perlu dari Rioga" dan langkah deploy yang disarankan.
