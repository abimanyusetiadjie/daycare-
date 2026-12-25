export type AgeGroupId = 'bayi' | 'toddler' | 'preschool';

export type SopId =
  | 'pro-asi-gizi'
  | 'keamanan-cctv'
  | 'pengasuh-terlatih'
  | 'kesehatan-kebersihan';

export type VisitSlotId =
  | 'weekday-morning'
  | 'weekday-afternoon'
  | 'saturday'
  | 'ask-fee-only';

export type DaycareImageKey =
  | 'hero-daycare'
  | 'ruang-tidur'
  | 'ruang-main'
  | 'ruang-makan'
  | 'timeline-sambut'
  | 'timeline-nutrisi'
  | 'timeline-tidur'
  | 'tim-pengasuh-1'
  | 'tim-pengasuh-2';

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
    moodLabel?: string; // misal "Ceria & Tenang"
    entries: DailyReportEntry[]; // 3–4 baris
    caregiverNote: string;
    caregiverSignature?: string;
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

export interface DailyRhythmStep {
  time: string;
  label: string;
}

export interface AgeProgram {
  id: AgeGroupId;
  tabLabel: string; // "Bayi", "Toddler", "Preschool"
  ageBadge: string; // "3 – 12 Bulan"
  caregiverRatio: string; // misal "1 Pengasuh : 2 Bayi"
  shortPhilosophy: string; // 1 kalimat hangat
  focusPoints: [string, string, string]; // tepat 3 poin stimulasi & pengasuhan
  scheduleOptions: string[]; // ["Full Day (07.30–17.30)", "Half Day", "Insidental"]
  dailyInclusions?: string[]; // Termasuk harian (makan/ASIP, mandi, laporan, CCTV)
  dailyRhythmPreview?: DailyRhythmStep[]; // 4 tonggak ritme khusus usia (pola Lovely Sunshine)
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

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  primaryCtaLabel: string;
  secondaryLinkLabel: string;
  secondaryLinkHref: string;
  imageAlt: string;
  photoCaption?: string;
}

export interface SectionHeaderCopy {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export interface FounderNote {
  quote: string;
  authorName: string;
  authorRole: string;
  reelsLabel: string;
  reelsUrl: string;
}

export interface DaycareUnitOption {
  id: string;
  label: string;
  shortArea: string;
  messageSuffix: string;
}

export interface FooterContent {
  closingNote: string;
  phoneDisplay: string;
  secondaryPhoneDisplay?: string;
  email?: string;
  instagramHandle: string;
  instagramUrl: string;
}
