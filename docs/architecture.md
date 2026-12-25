# Architecture — Astro 5 Islands & Pocket App Architecture

## 1. Prinsip Arsitektur
Website ini menggunakan **Static-First Islands Architecture** milik Astro 5:
1. **Zero-JS by Default:** Bagian statis (Navbar dasar, Hero, Trust Strip, Kartu Lokasi, Footer, dan JSON-LD) dikirim sebagai HTML + CSS murni agar *First Contentful Paint* (FCP) dan *Largest Contentful Paint* (LCP) nyaris instan.
2. **Selective Hydration:** Hanya komponen yang memerlukan perubahan state (tab, *bottom sheet*, switcher usia, carousel toggle, dan booking WA) yang ditulis sebagai React Island (`.tsx`) dan dihidrasi secara malas (`client:visible` / `client:idle`).
3. **Single Source of Truth untuk Sheet/Drawer:** Seluruh tombol `Jadwalkan Kunjungan` (baik yang berasal dari komponen statis `.astro` maupun dari dalam React Island) memicu **satu** *Tour Booking Sheet* global menggunakan Nano Stores agar tidak ada duplikasi DOM modal.

## 2. Struktur Direktori

```text
src/
├── assets/
│   └── images/               # Aset foto asli (.webp / source untuk astro:assets)
│       ├── hero-daycare.webp
│       ├── timeline-sambut.webp
│       ├── timeline-nutrisi.webp
│       ├── timeline-tidur.webp
│       ├── ruang-tidur.webp
│       ├── ruang-main.webp
│       └── tim-pengasuh-1.webp
├── components/
│   ├── static/               # Komponen Astro murni (0 KB JS ke browser)
│   │   ├── Navbar.astro
│   │   ├── HeroSection.astro
│   │   ├── LocationCard.astro
│   │   ├── Footer.astro
│   │   └── JsonLd.astro
│   ├── islands/              # Komponen React Interaktif (.tsx)
│   │   ├── DailyTimeline.tsx         # Section 2: 4 Tab Waktu + Pratinjau Laporan
│   │   ├── CareStandardsBento.tsx    # Section 3: Bento 2x2 + SOP Bottom Sheet/Drawer
│   │   ├── ProgramSwitcher.tsx       # Section 4: Segmented Switcher Usia
│   │   ├── SpaceAndStories.tsx       # Section 5: Toggle + Snap-Scroll Carousel
│   │   ├── FaqAccordion.tsx          # Section 6: Accordion 5 FAQ
│   │   ├── StickyThumbBar.tsx        # Mobile Sticky CTA (muncul setelah scroll 20%)
│   │   └── TourBookingSheet.tsx      # Global 2-Tap WhatsApp Booking Sheet
│   └── ui/                   # Primitif UI dipakai bersama antar Island
│       └── ResponsiveSheet.tsx       # Bottom Sheet (<768px) / Side Drawer (>=768px)
├── data/
│   ├── types.ts              # Kontrak TypeScript (lihat schema.md)
│   └── daycare.ts            # Seluruh konten copywriting, SOP, jadwal, FAQ
├── layouts/
│   └── BaseLayout.astro      # HTML shell, font imports, SEO meta, global sheet mount
├── pages/
│   └── index.astro           # Halaman utama menyusun 6 section secara flat
├── stores/
│   └── uiStore.ts            # Nano Stores untuk koordinasi TourBookingSheet & SOP Sheet
├── styles/
│   └── global.css            # Tailwind v4 @import, @theme design tokens, utility snap-scroll
└── utils/
    └── whatsapp.ts           # Pembangun URL wa.me ter-encode dengan pesan otomatis
```

## 3. Matriks Hidrasi Astro Islands

| Komponen | Tipe File | Direktif Hidrasi | Alasan Teknis |
| :--- | :--- | :--- | :--- |
| `Navbar`, `HeroSection`, `LocationCard`, `Footer` | `.astro` | **None (Static)** | Tidak butuh React; tombol CTA Hero cukup menggunakan *inline lightweight script* (`data-open-booking`) yang memanggil `openTourSheet()` dari `uiStore`. |
| `DailyTimeline` | `.tsx` | `client:visible` | Berada di layar ke-2; baru terhidrasi saat pengguna mulai menggulir mendekati section. |
| `CareStandardsBento` | `.tsx` | `client:visible` | Hanya memuat kode *Bottom Sheet* SOP saat pengguna mendekati Section 3. |
| `ProgramSwitcher` | `.tsx` | `client:visible` | Mengelola state tab usia dan mengirim `ageGroup` terpilih ke `uiStore` saat CTA diklik. |
| `SpaceAndStories` | `.tsx` | `client:visible` | Mengelola toggle mode (`Suasana & Tim` vs `Cerita Orang Tua`) dan tombol panah desktop. |
| `FaqAccordion` | `.tsx` | `client:visible` | Dapat juga menggunakan HTML native `<details>` + CSS transisi jika ingin memangkas 1 island lagi; gunakan React bila butuh animasi tinggi halus & *single-open*. |
| `StickyThumbBar` | `.tsx` | `client:idle` | Menggunakan `IntersectionObserver` pada elemen Hero untuk muncul mulus tanpa *scroll event listener* yang berat. |
| `TourBookingSheet` | `.tsx` | `client:idle` | Terpasang sekali di `BaseLayout.astro`, siap merespons klik tombol `Jadwalkan Kunjungan` dari titik mana pun. |

## 4. Koordinasi State Lintas Island (`src/stores/uiStore.ts`)
Gunakan `nanostores` agar tombol statis di Hero (`HeroSection.astro`), tombol di `Navbar.astro`, `StickyThumbBar.tsx`, dan CTA spesifik usia di `ProgramSwitcher.tsx` dapat membuka *Tour Booking Sheet* yang sama:

```ts
import { atom } from 'nanostores';
import type { AgeGroupId, SopId } from '../data/types';

export interface TourSheetState {
  isOpen: boolean;
  preselectedAge: AgeGroupId;
}

export const tourSheetStore = atom<TourSheetState>({
  isOpen: false,
  preselectedAge: 'toddler',
});

export const activeSopStore = atom<SopId null |>(null);

export function openTourSheet(age?: AgeGroupId) {
  tourSheetStore.set({
    isOpen: true,
    preselectedAge: age ?? tourSheetStore.get().preselectedAge,
  });
}

export function closeTourSheet() {
  tourSheetStore.set({ ...tourSheetStore.get(), isOpen: false });
}
```

### Menghubungkan Tombol `.astro` Statis ke Nano Stores
Di dalam `BaseLayout.astro`, pasang satu skrip tipis delegasi klik:
```html
<script>
  import { openTourSheet } from '../stores/uiStore';
  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement)?.closest('[data-open-tour]');
    if (trigger) {
      e.preventDefault();
      openTourSheet();
    }
  });
</script>
```
Dengan cara ini, `Navbar.astro` dan `HeroSection.astro` tetap **100% statis tanpa React** namun tetap interaktif.

## 5. Arsitektur Komponen `ResponsiveSheet.tsx`
Satu primitif UI dipakai ulang untuk **SOP Detail Sheet** (Section 3) dan **Tour Booking Sheet** (Global):
* **Mobile (di bawah `768px`):** Merender sebagai *Bottom Sheet* (`fixed inset-x-0 bottom-0 max-h-[82dvh] rounded-t-3xl`) dengan *drag handle* visual dan tombol tutup besar.
* **Desktop (`768px` ke atas):** Merender sebagai *Side Drawer* (`fixed inset-y-0 right-0 w-full max-w-md`) agar konsisten dengan gaya editorial dan tidak memotong konteks halaman secara agresif.
* **Perilaku Wajib:** Mengunci *body scroll* (`overflow: hidden`) saat terbuka, menutup saat klik *backdrop* atau menekan `Escape`, dan mengembalikan fokus ke elemen pemicu saat ditutup.

## 6. Alur Optimasi Gambar & Build
* **Hero Image:** Gunakan `<Image>` dari `astro:assets` dengan `loading="eager"` dan `fetchpriority="high"` agar LCP optimal.
* **Gambar di dalam React Islands:** Proses gambar terlebih dahulu melalui `getImage()` di file `.astro` (`index.astro`), lalu oper URL `.webp` hasil optimasi beserta `width`/`height` sebagai *props* ke komponen `.tsx`. Dengan begitu, *bundle* React tidak perlu menyertakan gambar mentah berukuran besar.
* **Deployment:** Output statis (`dist/`) dideploy langsung ke Vercel atau Cloudflare Pages dengan header *caching* aset immutable.