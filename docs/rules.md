# Rules — Engineering, UX & Visual Guardrails

Aturan ini bersifat **wajib dipatuhi** oleh developer maupun AI coding assistant selama membangun dan memelihara proyek website daycare ini.

## 1. Aturan Anti-Scroll-Fatigue (Non-Negotiable)
1. **Batas Section:** Halaman utama hanya boleh terdiri dari **6 section** sesuai `PRD.md`. Dilarang menambah section brosur tambahan (seperti daftar panjang fasilitas vertikal, tabel biaya raksasa, atau galeri grid 12 foto ke bawah).
2. **Aturan 30 Kata:** Di permukaan halaman utama, deskripsi setiap kartu maksimal **2 kalimat (sekitar 25–30 kata)**. Seluruh informasi SOP, daftar menu, atau rincian aturan wajib dimasukkan ke dalam `ResponsiveSheet` (*Bottom Sheet* / *Side Drawer*) atau `FaqAccordion`.
3. **Satu Kartu Aktif untuk Program Usia:** Section 4 dilarang menumpuk kartu Bayi, Toddler, dan Preschool secara vertikal di mobile. Wajib menggunakan *Segmented Switcher*.
4. **Hero Rasio 4:3:** Foto Hero di mobile dilarang menggunakan `h-screen` atau rasio vertikal tinggi yang mendorong *headline*, *Trust Strip*, dan tombol CTA keluar dari layar pertama.
5. **Peek Indicator di Carousel:** Section 5 di mobile wajib menggunakan `snap-x snap-mandatory` dengan lebar kartu `w-[82%]` (atau serupa) sehingga sekitar 15% kartu berikutnya terlihat sebagai petunjuk geser alami.

## 2. Aturan Visual & Estetika (Sentia × Lovely Sunshine)
1. **Strict Light-Mode Editorial:** Gunakan hanya token warna dari `design.md` (`#FAFAF8`, `#FFFFFF`, `#EAE6DF`, `#4A5D4E`, `#C67B5C`, `#2B2A28`). Dilarang menambahkan *dark mode toggle*, warna primer cerah seperti merah/biru/kuning ala TK generik, atau efek *glassmorphism* buram.
2. **Nol Clip-Art Kartun:** Dilarang menggunakan ilustrasi kartun vektor kekanak-kanakan, stiker bintang/pelangi, atau emoji berlebihan di *heading*. Gunakan foto candid alami dan ikon `lucide-react` bergaris tipis (`strokeWidth={1.5}`).
3. **Tipografi Disiplin:** *Heading* wajib memakai `Fraunces Variable`, teks isi & UI memakai `Plus Jakarta Sans Variable`, dan seluruh jam/rasio/suhu wajib menerapkan `tabular-nums`.
4. **Penggunaan Aksen Terracotta:** Warna `#C67B5C` hanya boleh dipakai untuk tombol konversi utama (`Jadwalkan Kunjungan` / `Lanjut ke WhatsApp`) dan penanda tab/pil aktif agar fokus mata orang tua langsung tertuju pada aksi utama.

## 3. Aturan Arsitektur Astro & Clean Code
1. **Jangan Hidrasi yang Statis:** Komponen `Navbar`, `HeroSection`, `LocationCard`, dan `Footer` wajib tetap berbentuk `.astro` tanpa React. Gunakan atribut `data-open-tour` untuk memicu `TourBookingSheet` lewat `uiStore`.
2. **Dilarang `client:load` Sembarangan:** Gunakan `client:visible` untuk island di bawah lipatan layar dan `client:idle` untuk `StickyThumbBar` serta `TourBookingSheet`.
3. **Optimasi Gambar di Layer Astro:** Semua gambar harus diproses lewat `astro:assets` (`<Image>` atau `getImage()`) ke format `.webp` dengan target ukuran file di bawah `100 KB`. Dilarang menaruh URL gambar mentah tak terkompresi langsung di dalam `.tsx`.
4. **Pemisahan Data dan UI:** Dilarang menulis *hardcode* teks konten, nomor WhatsApp, atau jadwal langsung di dalam JSX/Astro template. Semua teks konten wajib dibaca dari `src/data/daycare.ts` yang mengikuti kontrak `src/data/types.ts`.
5. **TypeScript Ketat:** Dilarang menggunakan tipe `any`. Jalankan `astro check` tanpa galat sebelum menganggap satu tahap selesai.

## 4. Aturan Aksesibilitas & Mobile Ergonomics
1. **Touch Target Minimal 44px:** Setiap tab, tombol tutup sheet (`X`), pil usia, dan tombol di *Sticky Thumb-Zone Bar* wajib memiliki area sentuh minimal `44x44px`.
2. **Safe Area Mobile:** `StickyThumbBar` wajib menyertakan `pb-[env(safe-area-inset-bottom)]` dan `Footer` wajib memiliki *bottom padding* ekstra (`pb-24 md:pb-12`) agar teks footer tidak tertutup *Sticky Bar* di HP.
3. **Aksesibilitas Sheet & Accordion:** Wajib mendukung atribut `role="dialog"`, `aria-modal="true"`, `aria-expanded`, `aria-controls`, tombol `Escape` untuk menutup, serta menghormati `prefers-reduced-motion`.

## 5. Aturan Copywriting & Nada Bicara (Bahasa Indonesia)
* **Hangat, Tenang, dan Jujur:** Hindari bahasa *hard-selling* seperti *"DISKON GILA!"*, *"BURUAN DAFTAR!"*, atau klaim berlebihan (*"TERBAIK NO. 1"*).
* **Spesifik & Praktis:** Gunakan kalimat konkret yang menenangkan orang tua (contoh: *"Kasur personal berlabel nama, suhu ruangan terjaga, dan mandi sore air hangat"* dibanding *"Fasilitas bintang lima terlengkap"*).

## 6. Definition of Done (Checklist Verifikasi Sebelum Deploy)
- [ ] Seluruh 6 section tampil mulus di viewport `375x812` (iPhone) dan `1440x900` (Desktop) tanpa *horizontal overflow* di luar area carousel.
- [ ] Total tinggi halaman mobile berada di rentang **5,0 – 6,2 layar** saat seluruh *Accordion* tertutup.
- [ ] Klik `Jadwalkan Kunjungan` dari Hero, Navbar, Kartu Program (memilih usia otomatis), dan *Sticky Bar* semuanya membuka `TourBookingSheet` dan menghasilkan tautan `wa.me` valid yang ter-encode rapi.
- [ ] Ke-4 kotak Bento Section 3 membuka SOP detail yang sesuai pada *Bottom Sheet* (mobile) dan *Side Drawer* (desktop).
- [ ] Tab 4 Section 2 merender pratinjau kartu Laporan Harian Digital dengan rapi.
- [ ] `npm run build` dan `npx astro check` selesai tanpa error; skor Lighthouse Mobile Performance >= 95.