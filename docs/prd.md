# PRD — Website Daycare Personal ("Editorial Pocket App")

## 1. Ringkasan Produk
Membangun website profil dan konversi kunjungan (*tour booking*) untuk layanan **Daycare Personal (Usia 3 Bulan – 5 Tahun)** dengan pendekatan *mobile-first*. Website ini dirancang untuk menggantikan pola website daycare konvensional yang terlalu panjang (*scroll fatigue*) menjadi pengalaman ringkas rasa aplikasi maksimal **5,8 layar mobile**.

## 2. DNA Kombinasi Referensi (Wajib Dipertahankan)
Website ini merupakan sintesis terstruktur dari dua benchmark utama yang direkayasa ulang agar ramah layar HP:

| Elemen | Sumber Referensi | Implementasi di Proyek Ini |
| :--- | :--- | :--- |
| **Suasana Visual & Alur Cerita** | **Sentia Early Learning** | Palet warna bumi (*Warm Paper*, *Sage Green*, *Terracotta*), tipografi *editorial serif*, foto candid pencahayaan alami (nol *clip-art*), dan alur cerita keseharian anak dari pagi hingga sore. |
| **Kepercayaan Praktis Lokal** | **Lovely Sunshine Daycare** | Konsep "Rumah Kedua", transparansi menu gizi/camilan, penyimpanan ASIP (Pro-ASI), jadwal mandi & tidur, rasio pengasuh, keamanan CCTV, dan pratinjau Laporan Harian Digital. |
| **Solusi Anti-Scroll-Fatigue** | **Arsitektur Pocket App** | Memadatkan 12–15 layar vertikal menjadi **6 section (~5,8 layar mobile)** menggunakan Tab Waktu Horizontal, Bento Grid 2x2 + *Bottom Sheet*, *Segmented Switcher* Usia, *Snap-Scroll* dengan *peek* 15%, dan *Sticky Thumb-Zone Bar*. |

## 3. Target Pengguna & Skenario Utama
* **Persona:** Orang tua pekerja muda (usia 25–38 tahun), memiliki anak usia 3 bulan – 5 tahun, mengakses situs dari Instagram atau Google Maps melalui HP dengan satu tangan.
* **Kekhawatiran Utama:** Keamanan fisik/CCTV, penanganan ASIP & makanan sehat, kebersihan/mandi, rasio pengasuh, SOP anak sakit, dan lokasi.
* **Tujuan Konversi (kurang dari 90 detik):** Pengunjung merasa tenang secara emosional, memverifikasi standar pengasuhan tanpa lelah menggulir, lalu menjadwalkan kunjungan (*survey lokasi*) melalui WhatsApp dengan pesan otomatis yang sudah terisi rapi.

## 4. Ruang Lingkup Fungsional (6 Section + Layer Global)

### Layer Global
* **Top Navbar Minimalis (`56px`):** Logo *wordmark* serif di kiri, tombol menu ringkas di kanan (Desktop menampilkan tautan *anchor* + tombol `Jadwalkan Kunjungan`).
* **Sticky Thumb-Zone Bar (Khusus Mobile):** Muncul setelah *scroll* melewati 20% Hero. Berisi dua aksi di area ibu jari:
  * Sekunder (35%): `Lokasi` (gulir halus ke Section 6).
  * Primer (65%): `Jadwalkan Kunjungan` (membuka *Tour Booking Sheet*).

### Section 1 — Hero "Rumah Kedua" & Trust Strip (~0,9 Layar Mobile)
* Foto candid rasio `4:3` (sudut membulat `16px`), *eyebrow* rentang usia, *headline* editorial serif, *subheadline* 1 kalimat.
* **Trust Strip (3 pil ringkas):** `CCTV Real-Time`, `Pro-ASI & Ahli Gizi`, `Laporan Harian`.
* CTA utama `Jadwalkan Kunjungan` + tautan halus `Lihat rutinitas harian`.

### Section 2 — "Sehari di Rumah Kedua" (~1,0 Layar Mobile)
* **4 Tab Waktu Horizontal** mengganti konten di dalam 1 kartu tetap:
  1. `07.30 · Sambut` (cek suhu, serah terima catatan orang tua).
  2. `11.30 · Nutrisi` (menu *real food* non-MSG ahli gizi & camilan buah).
  3. `13.30 · Mandi & Tidur` (ruang tidur ber-AC dengan kasur personal, mandi sore air hangat).
  4. `16.30 · Laporan` (*Killer Micro-Feature*: menampilkan **Pratinjau Kartu Laporan Harian Digital** berisi log makan, durasi tidur, mandi sore, suhu, dan suasana hati anak).
* Setiap tab menampilkan 1 foto rasio `16:10` (kecuali Tab 4 yang menampilkan UI pratinjau laporan), narasi hangat maksimal 2 kalimat (Sentia), dan 2 poin praktis (Lovely Sunshine).

### Section 3 — Standar Pengasuhan & Keamanan (~0,9 Layar Mobile)
* **Bento Grid 2x2** berisi 4 pilar utama:
  1. `Pro-ASI & Dapur Gizi`
  2. `Keamanan & CCTV`
  3. `Pengasuh Terlatih`
  4. `Kesehatan & Kebersihan`
* Setiap kotak hanya menampilkan ikon garis halus, judul, 1 baris ringkasan, dan penanda `Lihat SOP`.
* Mengetuk salah satu kotak membuka **SOP Detail Sheet** (*Bottom Sheet* di mobile, *Side Drawer* di desktop) yang berisi SOP rinci, jadwal/prosedur, dan contoh menu/aturan tanpa memanjangkan halaman utama.

### Section 4 — Program Usia & Opsi Penitipan (~0,9 Layar Mobile)
* **Segmented Switcher (3 pil):** `Bayi (3–12 Bln)` | `Toddler (1–2 Thn)` | `Preschool (3–5 Thn)`.
* Menampilkan **1 kartu aktif** sesuai pilihan: rasio pengasuh (ditebalkan), 3 poin stimulasi & pendampingan utama, pil opsi jam (`Full Day`, `Half Day`, `Insidental`), dan tombol kontekstual `Tanya Kuota & Biaya Kelas [Usia]` yang langsung membuka *Tour Booking Sheet* dengan usia terpilih.

### Section 5 — Ruang, Wajah Pengasuh & Cerita Orang Tua (~1,0 Layar Mobile)
* **Toggle 2 Mode:** `Suasana & Tim` | `Cerita Orang Tua`.
* **Horizontal Snap-Scroll** di mobile dengan *peek* ~15% kartu berikutnya di sisi kanan agar intuitif untuk digeser.
  * Mode 1: Foto ruang nyata (ruang tidur, area main, dapur) + kartu profil pengasuh inti (nama, pengalaman, sertifikasi P3K).
  * Mode 2: Kartu testimoni orang tua asli (maksimal 3 baris, mencantumkan nama panggilan orang tua, usia anak, dan lama menitipkan).

### Section 6 — FAQ Kritis, Lokasi & Penutup (~0,9 Layar Mobile)
* **Accordion FAQ** (5 pertanyaan paling sensitif, tertutup secara *default*): SOP anak demam, toleransi telat jemput, prosedur ASIP & perlengkapan, jadwal *survey* lokasi, dan masa adaptasi (*trial*).
* **Kartu Lokasi & Jam Operasional:** Alamat lengkap, patokan terdekat, jam buka, dan tautan langsung Google Maps.
* **Footer Editorial Ringkas:** Satu kalimat penutup hangat + info kontak dasar.

### Layer Konversi — Tour Booking Sheet (2 Ketukan ke WhatsApp)
* Dibuka dari CTA mana saja sebagai *Bottom Sheet* (mobile) atau *Side Drawer/Modal* (desktop).
* **Input 1:** Pilih Usia Anak (`3–12 Bln`, `1–2 Thn`, `3–5 Thn`) — otomatis terisi jika dipicu dari Section 4.
* **Input 2:** Pilih Waktu Kunjungan (`Hari Kerja Pagi`, `Hari Kerja Sore`, `Sabtu`, `Tanya Biaya Dulu`).
* **Aksi:** Tombol `Lanjut ke WhatsApp` membuka tautan `https://wa.me/...` dengan pesan pre-filled yang sopan dan terstruktur.

## 5. Kebutuhan Non-Fungsional & SEO
* **Performa Mobile:** Google Lighthouse Mobile Performance minimal **95**, LCP kurang dari **1,8 detik** di jaringan 4G, CLS **0,00**.
* **Ukuran Media:** Seluruh gambar berformat `.webp` di bawah **100 KB** dengan dimensi eksplisit.
* **SEO Lokal:** Metadata OpenGraph lengkap, `sitemap.xml`, dan *Structured Data* JSON-LD bertipe `ChildCare` / `LocalBusiness` (alamat, jam operasional, koordinat, nomor telepon).
* **Aksesibilitas:** Kontras teks minimal WCAG AA, ukuran target sentuh minimal `44x44px`, dukungan tombol `Escape` dan *focus trap* pada *Sheet/Drawer*.

## 6. Di Luar Ruang Lingkup (Out of Scope v1)
* Portal login orang tua atau aplikasi laporan harian *real-time* berbasis database.
* Pembayaran *online* / *payment gateway* SPP.
* CMS *headless* kompleks (seluruh konten v1 dikelola terpusat via file TypeScript terstruktur agar ringan dan nol biaya *maintenance*).