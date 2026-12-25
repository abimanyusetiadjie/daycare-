# Schema — Kontrak Data & Struktur Konten Daycare

Seluruh konten website disimpan secara terstruktur dan *type-safe* di `src/data/` tanpa ketergantungan database eksternal pada v1. File ini mendefinisikan kontrak TypeScript (`src/data/types.ts`), batas panjang teks anti-*scroll-fatigue*, serta skema JSON-LD SEO lokal.

## 1. Definisi Tipe Data (`src/data/types.ts`)

```ts
export type AgeGroupId = 'bayi' | 'toddler' | 'preschool';

export type SopId = 'pro-asi-gizi' | 'keamanan-cctv' | 'pengasuh-terlatih' | 'kesehatan-kebersihan';

export type VisitSlotId = 'weekday-morning' | 'weekday-afternoon' | 'saturday' | 'ask-fee-only';

export interface SiteConfig {
  brandName: string;
  tagline: string;
  ageRangeLabel: string; // contoh: "USIA 3 BULAN – 5 TAHUN"
  whatsappNumber: string; // format internasional tanpa +, misal "6281234567890"
  address: {
    street: string;
    district: string;
    city: string;
    landmark: string; // patokan terdekat
    googleMapsUrl: string;
    coordinates: { lat: number; lng: number };
  };
  operatingHours: {
    weekdays: string; // misal "Senin – Jumat, 07.00 – 17.30 WIB"
    saturday?: string; // misal "Sabtu (Kunjungan/Insidental), 08.00 – 13.00 WIB"
  };
  trustBadges: [string, string, string]; // tepat 3 pil di Hero
}

export interface DailyReportEntry {
  time: string; // format 24 jam, misal "11.40"
  activity: string;
  statusTag: string; // misal "Lahap", "1j 45m", "36,5°C"
}

export interface DailyTimelineTab {
  id: 'sambut' | 'nutrisi' | 'mandi-tidur' | 'laporan';
  timeLabel: string; // misal "07.30"
  shortTitle: string; // misal "Sambut"
  headline: string;
  narrative: string; // WAJIB maksimal 2 kalimat (gaya Sentia)
  practicalPoints: [string, string]; // tepat 2 poin praktis (gaya Lovely Sunshine)
  imageSrc?: string; // dipakai tab 1–3 (rasio 16:10)
  imageAlt?: string;
  reportPreview?: {
    childLabel: string; // misal "Raya · 18 Bulan"
    dateLabel: string; // misal "Contoh Laporan Harian"
    entries: DailyReportEntry[]; // 3–4 baris
    caregiverNote: string;
  };
}

export interface CareStandardItem {
  id: SopId;
  iconName: 'milk' | 'shield-check' | 'heart-handshake' | 'sparkles';
  title: string; // maksimal 3 kata
  cardSummary: string; // WAJIB maksimal 1 baris (<= 45 karakter)
  sheetTitle: string;
  sheetIntro: string; // 1–2 kalimat pengantar di dalam Bottom Sheet
  sopHighlights: Array<{
    label: string;
    detail: string;
  }>; // 3–4 poin SOP rinci
  sampleBox?: {
    title: string; // misal "Contoh Menu 3 Hari" atau "Protokol ASIP"
    items: string[];
  };
}

export interface AgeProgram {
  id: AgeGroupId;
  tabLabel: string; // "Bayi", "Toddler", "Preschool"
  ageBadge: string; // "3 – 12 Bulan"
  caregiverRatio: string; // misal "1 Pengasuh : 2 Bayi"
  shortPhilosophy: string; // 1 kalimat hangat
  focusPoints: [string, string, string]; // tepat 3 poin stimulasi & pengasuhan
  scheduleOptions: string[]; // ["Full Day (07.30–17.30)", "Half Day", "Insidental"]
  ctaLabel: string; // misal "Tanya Kuota & Biaya Kelas Bayi"
}

export interface SpaceGalleryItem {
  id: string;
  category: 'ruang' | 'tim';
  title: string;
  subtitle: string; // nama ruang atau peran + pengalaman pengasuh
  caption: string; // maksimal 2 baris
  imageSrc: string;
  imageAlt: string;
  badge?: string; // misal "Bersertifikat P3K Anak" atau "Sterilisasi UV Harian"
}

export interface ParentTestimonial {
  id: string;
  quote: string; // WAJIB maksimal 3 baris (~180 karakter)
  parentName: string; // misal "Mama Keenan"
  childContext: string; // misal "Usia 14 bln · 8 bulan bersama kami"
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string; // ringkas, jelas, maksimal 3 kalimat
}

export interface TourBookingOption {
  id: VisitSlotId;
  label: string;
  messagePhrase: string;
}
```

## 2. Kontrak Template Pesan WhatsApp
Digunakan oleh `src/utils/whatsapp.ts` agar admin menerima pesan terstruktur tanpa perlu wawancara ulang:

```ts
// Output jika pengguna memilih jadwal kunjungan:
"Halo Admin {brandName}, saya ingin menjadwalkan kunjungan untuk melihat suasana daycare. Anak saya usia {ageLabel}, rencananya ingin berkunjung pada {visitPhrase}. Mohon info ketersediaan jadwal dan rincian biayanya. Terima kasih."

// Output jika pengguna memilih 'ask-fee-only':
"Halo Admin {brandName}, saya tertarik dengan program {ageLabel}. Boleh dibantu info rincian biaya, kuota yang tersedia, dan prosedur kunjungan lokasinya? Terima kasih."
```

## 3. Anggaran Konten Anti-Scroll-Fatigue (Content Budget)
* **Trust Strip Hero:** Tepat **3 item**, maksimal 3 kata per item.
* **Timeline Section 2:** Tepat **4 tab**, narasi maksimal **25 kata**, poin praktis tepat **2 item**.
* **Bento Section 3:** Tepat **4 kotak** (membentuk grid 2x2 simetris), ringkasan kotak maksimal **45 karakter**. Seluruh teks di atas 30 kata wajib berada di `sopHighlights` (dalam *Bottom Sheet*).
* **Program Section 4:** Tepat **3 kelompok usia**, maksimal **3 butir fokus** per usia.
* **Galeri & Tim Section 5:** Maksimal **5 kartu** di mode `Suasana & Tim` dan **4 kartu** di mode `Cerita Orang Tua`.
* **FAQ Section 6:** Tepat **5 pertanyaan kritis**, status awal seluruh item tertutup (`false`).

## 4. Skema SEO Lokal (JSON-LD `ChildCare`)
Disuntikkan pada `<head>` di `src/layouts/BaseLayout.astro`:

```json
{
  "@context": "[https://schema.org](https://schema.org)",
  "@type": "ChildCare",
  "name": "{{brandName}}",
  "description": "{{tagline}}",
  "telephone": "+{{whatsappNumber}}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{{address.street}}",
    "addressLocality": "{{address.city}}",
    "addressCountry": "ID"
  },
  "openingHours": "Mo-Fr 07:00-17:30",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 0,
    "longitude": 0
  }
}
```