# Design System — Warm Editorial Pocket App (Sentia × Lovely Sunshine)

## 1. Filosofi Visual
Menggabungkan ketenangan editorial **Sentia Early Learning** dengan kejernihan informasi praktis **Lovely Sunshine** dalam kerangka antarmuka *light-mode* yang bersih, hangat, dan bebas *clutter*.
* **Ya:** Ruang putih lega (*whitespace*), garis pembatas arsitektural tipis (`1px`), fotografi alami candid, sudut membulat lembut, dan transisi halus rasa aplikasi.
* **Tidak:** *Dark mode*, warna neon, *glassmorphism* berlebihan, gradien pelangi, bayangan drop-shadow tebal, dan ilustrasi kartun *clip-art* generik.

## 2. Sistem Warna (Design Tokens)

| Token CSS | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--bg-paper` | `#FAFAF8` | Latar belakang kanvas utama (kertas hangat, nyaman di mata malam hari) |
| `--bg-surface` | `#FFFFFF` | Permukaan kartu utama, *Bottom Sheet*, *Accordion*, dan *Sticky Bar* |
| `--bg-subtle` | `#F3F0EA` | Latar tab non-aktif, pil info, dan kotak pratinjau laporan harian |
| `--border-hairline` | `#EAE6DF` | Garis tepi `1px solid` seluruh kartu, pemisah section, dan input |
| `--color-sage` | `#4A5D4E` | Warna primer identitas (rasa aman, tenang, kepercayaan, label aktif sekunder) |
| `--color-sage-soft` | `#EDF2EE` | Latar lencana kepercayaan (*Trust Strip*), pil rasio pengasuh, badge sukses |
| `--color-terracotta` | `#C67B5C` | Warna aksen hangat khusus CTA utama (`Jadwalkan Kunjungan`) & indikator aktif |
| `--color-terracotta-hover` | `#B0684A` | Status *hover/active* tombol primer |
| `--text-primary` | `#2B2A28` | Teks *heading* dan paragraf utama (*Warm Charcoal*, bukan `#000000`) |
| `--text-secondary` | `#5E5B55` | Teks deskripsi pendukung, ringkasan kartu, dan narasi sekunder |
| `--text-muted` | `#8A857D` | Label *eyebrow*, stempel waktu, dan keterangan mikro |

## 3. Tipografi
* **Display & Headings:** `Fraunces Variable` (serif organik yang hangat dan personal).
  * `font-variation-settings: "SOFT" 50, "WONK" 0;`
* **Body, UI & Angka:** `Plus Jakarta Sans Variable` (bersih, modern, sangat jelas di layar HP).
* **Angka & Jam:** Gunakan `font-variant-numeric: tabular-nums;` pada label waktu (`07.30`, `11.30`, `13.30`, `16.30`), rasio (`1:2`), dan suhu (`36,5°C`) agar sejajar presisi.

### Skala Tipografi (Mobile → Desktop)
* **Hero H1:** `28px` / `1.2` (`tracking -0.02em`) → Desktop `44px` / `1.15`
* **Section H2:** `22px` / `1.25` (`tracking -0.015em`) → Desktop `32px` / `1.2`
* **Card Title H3:** `17px` / `1.3` → Desktop `19px` / `1.3`
* **Body Copy:** `15px` / `1.6` → Desktop `16px` / `1.65`
* **Eyebrow / Badge:** `11px`–`12px`, `uppercase`, `tracking 0.08em`, `font-semibold`

## 4. Geometri, Elevasi & Ritme Spasi
* **Container Maksimal:** `max-w-5xl` (`1024px`) di desktop agar ritme baca editorial tetap fokus dan tidak melebar berlebihan; `px-4` (`16px`) di mobile.
* **Jarak Antar Section:** `py-10` (`40px`) di mobile agar total tinggi halaman terkunci di ~5,8 layar; `py-16` (`64px`) di desktop.
* **Border Radius:**
  * Foto Hero & Kartu Besar: `16px` (`rounded-2xl`)
  * Kartu Bento & Pratinjau Laporan: `12px` (`rounded-xl`)
  * Tombol, Tab & Segmented Control: `9999px` (`rounded-full`) atau `10px` (`rounded-lg`)
  * *Bottom Sheet*: `rounded-t-3xl` (`24px` hanya sudut atas)
* **Elevasi:** Mengandalkan garis `1px solid #EAE6DF` dibanding bayangan tebal. Gunakan bayangan halus (`0 -4px 24px rgba(43,42,40,0.06)`) hanya pada *Sticky Thumb-Zone Bar* dan *Bottom Sheet / Side Drawer*.

## 5. Matriks Adaptasi Responsif (Mobile vs. Desktop)

| Section / Komponen | Mobile (di bawah `768px`) | Desktop (`1024px` ke atas) |
| :--- | :--- | :--- |
| **Navbar** | Tinggi `56px`, logo + tombol `Menu` | Tinggi `68px`, logo + 4 *anchor links* + tombol `Jadwalkan Kunjungan` |
| **Section 1: Hero** | Vertikal: Foto `4:3` di atas, teks + *Trust Strip* + CTA di bawah | Split 2 kolom (`55%` teks di kiri, `45%` foto berbingkai tipis di kanan) |
| **Section 2: Sehari di Rumah Kedua** | 4 tab horizontal (*scrollable pill bar*) di atas 1 kartu konten | 2 kolom: 4 daftar waktu vertikal di kiri (`38%`), kartu foto/laporan di kanan (`62%`) |
| **Section 3: Standar Pengasuhan** | **Bento Grid 2x2** → ketuk membuka ***Bottom Sheet*** (tinggi maks `80dvh`) | **Grid 4 Kolom** sejajar → klik membuka ***Side Drawer*** kanan (`max-w-md`) |
| **Section 4: Program Usia** | *Segmented Switcher* 3 pil + 1 kartu vertikal | *Segmented Switcher* 3 pil + 1 kartu horizontal 2 kolom (stimulasi kiri, rasio & paket kanan) |
| **Section 5: Ruang & Testimoni** | Toggle 2 tab + *Horizontal Snap-Scroll* (`w-[82%]` agar *peek* ~15% terlihat) | Toggle 2 tab + Grid 3 kolom rapi dengan navigasi panah halus |
| **Section 6: FAQ & Lokasi** | Accordion tumpuk di atas Kartu Lokasi | 2 kolom: Accordion FAQ di kiri (`58%`), Kartu Lokasi & Jam Buka di kanan (`42%`) |
| **Sticky CTA** | *Sticky Thumb-Zone Bar* (`64px` + `env(safe-area-inset-bottom)`) | Tidak tampil (digantikan tombol permanen di Navbar) |

## 6. Spesifikasi Komponen Kunci
1. **Pratinjau Laporan Harian (Tab 4 Section 2):** Tampilkan menyerupai kartu notifikasi bersih di dalam bingkai `#F3F0EA` dengan *header* nama anak contoh, tanggal, dan 3–4 baris *timeline* bertitik warna *Sage Green* (`#4A5D4E`) serta teks status singkat.
2. **Bottom Sheet / Side Drawer:**
   * Mobile: dilengkapi *drag handle* kecil (`w-10 h-1 bg-[#D8D3CA] rounded-full`) di tengah atas, tombol tutup `X` di kanan atas (`44x44px`), latar belakang *backdrop* `bg-[#2B2A28]/35`.
   * Animasi masuk halus `220ms cubic-bezier(0.22, 1, 0.36, 1)` dengan dukungan `prefers-reduced-motion`.
3. **Fotografi & Aset Media:**
   * Pencahayaan alami (*warm daylight*), hindari foto *stock* kaku wajah menghadap kamera ala studio formal.
   * Wajib `.webp`, ukuran file target di bawah `100 KB` per aset, rasio terkunci (`4:3` untuk Hero & Galeri, `16:10` untuk Timeline, `1:1` untuk foto pengasuh).