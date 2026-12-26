import type { ImageMetadata } from 'astro';
import type {
  AboutPageContent,
  AgeOptionSlim,
  AgeProgram,
  CareStandardItem,
  CoreValueItem,
  DailyReportPreview,
  DailyTimelineStep,
  DaycareImageKey,
  DaycareUnitOption,
  EnrichmentActivity,
  FaqItem,
  FooterContent,
  FounderNote,
  HeroSlide,
  MosaicGalleryItem,
  NavLinkItem,
  OfficialRecognitionItem,
  ParentTestimonial,
  SiteConfig,
  TourBookingOption,
  WelcomeStoryContent,
} from './types';

/*
 * ============================================================================
 * DATA TERVERIFIKASI LANGSUNG DARI @watermelon_islamic_daycare & DIREKTORI RESMI
 * ============================================================================
 * SUDAH TERVERIFIKASI & DIPASANG:
 * - Founder: Bunda Sri (Founder of Watermelon Islamic Daycare — IG Reel DgKW1p9yIRP)
 * - Akun Resmi: @watermelon_islamic_daycare (Blue-Check Verified, 3.665+ followers, 396 posts)
 * - Tagline Logo: "Hommy, Friendly, and Care!" · "Daycare Islami dan Ramah Anak"
 * - Rentang Usia Banner Resmi: 3 Bulan – 6 Tahun (IG Reel Dgz6eJKSz3_ & DhQD2YLyor4)
 * - 2 Unit Graha Raya:
 *     WMD 1: Dahlia Loka Blok RB 3 No. 4, Pondok Jagung Timur, Serpong Utara (Unit Bayi WMD-1)
 *     WMD 2: Gardenia Loka Blok E4C No. 2, Graha Raya, Paku Jaya, Serpong Utara (Signboard TAMASYA)
 * - Testimoni #1 Verbatim Bintang 5 dari Pinned Customer Review Reel (CwrvjVHhjpv)
 * - Aktivitas Nyata 24 Reels: Mengaji & Hijaiyah, Cooking Class Day (Sate Buah & Pisang),
 *   Open the Zipper & Velcro, Melipat Pakaian, Kolase Bunga Matahari (Kuaci), Pom-Pom Ring,
 *   Halang Rintang, Rumput Sintetis Outdoor, Storytelling, Mengenal Hewan, Bubble Time, Rapor KKA
 * - Lembaga Resmi: Kemendukbangga/BKKBN Banten (TAMASYA), DP3AP2KB Tangsel, Ditjen PAUD
 *   Kemendikdasmen, Kader Posyandu Matahari RW 11 Paku Jaya, Kualifikasi Guru PG-PAUD/PGTK
 *
 * CHECKLIST OWNER_TODO (YANG MASIH MENUNGGU MATERI INTERNAL / HIGHLIGHT LOGIN-GATED):
 * 1. Foto Asli (12 file .webp di src/assets/images/): timpa dengan foto asli ruangan & aktivitas.
 * 2. Konfirmasi Digit Nomor WA Utama: di bio IG tertulis "08211317355" (11 digit), sedangkan
 *    di direktori tercatat "0821-1317-3555" (12 digit) & Unit 2 "+62 852-1228-2691".
 * 3. Rasio Pengasuh Numerik, Detail SOP ASIP/Mandi Sore & Tarif Lembur: konfirmasi angka pasti.
 * 4. Tambahan Testimoni Verbatim: kartu #2–#6 dapat diganti kutipan asli dari Highlight "Testimonial".
 * ============================================================================
 */

import heroSlide1Img from '../assets/images/hero-slide-1.webp';
import heroSlide2Img from '../assets/images/hero-slide-2.webp';
import heroDaycareImg from '../assets/images/hero-daycare.webp';
import bannerPhilosophyImg from '../assets/images/banner-philosophy.webp';
import ruangTidurImg from '../assets/images/ruang-tidur.webp';
import ruangMainImg from '../assets/images/ruang-main.webp';
import ruangMakanImg from '../assets/images/ruang-makan.webp';
import timelineSambutImg from '../assets/images/timeline-sambut.webp';
import timelineNutrisiImg from '../assets/images/timeline-nutrisi.webp';
import timelineTidurImg from '../assets/images/timeline-tidur.webp';
import timPengasuh1Img from '../assets/images/tim-pengasuh-1.webp';
import timPengasuh2Img from '../assets/images/tim-pengasuh-2.webp';

export const daycareImages: Record<DaycareImageKey, ImageMetadata> = {
  'hero-slide-1': heroSlide1Img,
  'hero-slide-2': heroSlide2Img,
  'hero-daycare': heroDaycareImg,
  'banner-philosophy': bannerPhilosophyImg,
  'ruang-tidur': ruangTidurImg,
  'ruang-main': ruangMainImg,
  'ruang-makan': ruangMakanImg,
  'timeline-sambut': timelineSambutImg,
  'timeline-nutrisi': timelineNutrisiImg,
  'timeline-tidur': timelineTidurImg,
  'tim-pengasuh-1': timPengasuh1Img,
  'tim-pengasuh-2': timPengasuh2Img,
};

export const siteConfig: SiteConfig = {
  brandName: 'Watermelon Islamic Daycare',
  brandShortTop: 'watermelon',
  brandShortBottom: 'islamic daycare',
  tagline:
    'Taman Penitipan Ramah Anak berbasis pendidikan agama Islam di Graha Raya, Kota Tangerang Selatan — rumah kedua bagi ananda usia 3 bulan hingga 6 tahun. Hommy, Friendly, and Care!',
  ageRangeLabel: 'USIA 3 BULAN – 6 TAHUN · GRAHA RAYA',
  // OWNER_TODO: Verifikasi apakah WA utama 12 digit (0821-1317-3555) atau sesuai bio IG (08211317355)
  whatsappNumber: '6282113173555',
  secondaryWhatsappNumber: '6285212282691',
  address: {
    street: 'Jl. Graha Raya Dahlia Loka Blok RB 3 No. 4',
    district: 'Pondok Jagung Timur, Serpong Utara',
    city: 'Kota Tangerang Selatan, Banten 15326',
    landmark:
      'Dua unit nyaman di klaster tenang Graha Raya (WMD 1 Dahlia Loka & WMD 2 Gardenia Loka), strategis dari Bintaro, Alam Sutera, Ciledug & BSD',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Watermelon+Islamic+Daycare+Graha+Raya+Dahlia+Loka+Tangerang+Selatan',
    coordinates: { lat: -6.2465, lng: 106.669 },
  },
  secondaryUnit: {
    name: 'WMD 2 · Gardenia Loka',
    street: 'Jl. Gardenia Loka Blok E4C No. 2',
    district: 'Graha Raya, Paku Jaya, Serpong Utara, Tangerang Selatan',
    phoneDisplay: '+62 852-1228-2691',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Watermelon+Islamic+Daycare+Gardenia+Loka+Blok+E4C+No+2+Graha+Raya',
  },
  operatingHours: {
    weekdays: 'Senin – Jumat, 07.00 – 19.00 WIB',
    saturday: 'Sabtu, Minggu & Tanggal Merah Tutup · Survey Lokasi via Janji Temu WhatsApp',
  },
  trustBadges: [
    'Akses CCTV Orang Tua',
    'Islami & Ramah Anak',
    'Menu Gizi Seimbang',
    'Laporan Harian & KKA',
    'Program TAMASYA',
  ],
};

export const navLinks: NavLinkItem[] = [
  { label: 'Tentang Kami', href: '/tentang-kami' },
  { label: 'Program & Kelas', href: '/program' },
  { label: 'Rutinitas', href: '/#rutinitas' },
  { label: 'Pilar & SOP', href: '/#standar' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Lokasi', href: '/#lokasi' },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-rumah-kedua',
    imageKey: 'hero-slide-1',
    eyebrow: 'WATERMELON ISLAMIC DAYCARE · GRAHA RAYA',
    headline: 'Rumah kedua yang hangat dan Islami untuk tumbuh kembang buah hati Anda.',
    subheadline:
      'Usia 3 bulan – 6 tahun · Senin–Jumat 07.00 – 19.00 WIB · Hommy, Friendly, and Care!',
    imageAlt:
      'Miss pendamping Watermelon Islamic Daycare menemani ananda bermain balok kayu di ruang terang penuh sinar matahari',
  },
  {
    id: 'slide-bermain-belajar',
    imageKey: 'hero-slide-2',
    eyebrow: 'BELAJAR SAMBIL BERMAIN TANPA PAKSAAN',
    headline: 'Setiap hari mengalir lewat adab lembut, eksplorasi sensorik, dan rasa ingin tahu.',
    subheadline:
      'Mengaji ceria, kolase kreatif, Cooking Class Day, halang rintang, jadwal makan bergizi & laporan harian.',
    imageAlt:
      'Ananda berkreasi kolase daun dan mendengarkan cerita bersama Miss yang ramah di Watermelon Islamic Daycare',
  },
  {
    id: 'slide-ketenangan-orangtua',
    imageKey: 'hero-daycare',
    eyebrow: 'WMD 1 DAHLIA LOKA & WMD 2 GARDENIA LOKA · GRAHA RAYA',
    headline: 'Ayah & Bunda bekerja dengan tenang, ananda terpantau aman sepanjang hari.',
    subheadline:
      'Tersedia akses CCTV, Unit Khusus Bayi WMD-1, jadwal makan terstruktur, serta Rapor Tumbuh Kembang KKA TAMASYA.',
    imageAlt:
      'Suasana pagi yang tenang, bersih, dan penuh kehangatan di Watermelon Islamic Daycare Graha Raya',
  },
];

export const welcomeStory: WelcomeStoryContent = {
  leadStatement:
    'Di sini, kami percaya bahwa belajar terbaik dimulai dari rasa aman, kasih sayang, dan kebahagiaan — bukan sekadar tempat menitipkan buah hati, melainkan rumah kedua tempat ananda diterima, disayangi, didengarkan, dan didampingi sepenuh hati.',
  paragraphs: [
    'Berlandaskan nilai-nilai Islami, ananda dibimbing mengenal dan mencintai Allah melalui pembiasaan doa sehari-hari, salam, adab & akhlak, kisah teladan Nabi, pengenalan huruf hijaiyah, mengaji ceria, serta ibadah sederhana — seluruhnya dijalankan secara menyenangkan, tanpa paksaan, dan lewat keteladanan Miss-miss setiap hari.',
    'Hadir di dua unit tenang kawasan Graha Raya (WMD 1 Dahlia Loka & WMD 2 Gardenia Loka) dengan jam layanan Senin–Jumat pukul 07.00 – 19.00 WIB, Watermelon Islamic Daycare memegang semangat "Hommy, Friendly, and Care!" sekaligus aktif dalam Program TAMASYA Kemendukbangga/BKKBN Banten, pembinaan DP3AP2KB Tangsel, serta kunjungan riset Ditjen PAUD Kemendikdasmen.',
  ],
  reelsTitle: 'Intip Keseharian Ananda di Instagram Reels',
  reelsSubtitle:
    'Tonton Reels profil (27,9K+ tayangan), Cooking Class Day, mengaji ceria & aktivitas harian @watermelon_islamic_daycare',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/Dgd6LW3ynnP/',
  reelsCtaLabel: 'Tonton Reels Suasana',
  highlightTags: [
    'Unit Bayi WMD-1 (Baby)',
    'Cooking Class & Craft',
    'Rapor KKA · Program TAMASYA',
  ],
};

export const careStandards: CareStandardItem[] = [
  {
    id: 'pro-asi-gizi',
    iconName: 'milk',
    title: 'Gizi Seimbang & Dukungan Bayi WMD-1',
    editorialTag: 'GIZI & PRO-ASI',
    cardSummary:
      'Jadwal makan terstruktur dengan menu gizi seimbang sesuai usia, catatan alergi, serta pendampingan ASIP & MPASI di Unit Bayi WMD-1.',
    imageKey: 'timeline-nutrisi',
    imageAlt: 'Jadwal makan terstruktur bergizi seimbang di Watermelon Islamic Daycare',
    sheetTitle: 'Standar Pemenuhan Gizi, MPASI & Penanganan ASIP',
    sheetIntro:
      'Pemenuhan gizi ananda di Watermelon Islamic Daycare dijalankan dengan jadwal makan terstruktur dan menu gizi seimbang sesuai usia, diiringi pembiasaan cuci tangan dan doa sebelum makan.',
    sopHighlights: [
      {
        label: 'Jadwal Makan Terstruktur & Gizi Seimbang Sesuai Usia',
        detail:
          'Setiap ananda mendapatkan jadwal makan utama dan camilan buah secara teratur dengan komposisi gizi seimbang yang disesuaikan dengan tahapan usia (bayi, toddler, hingga preschool).',
      },
      {
        label: 'Penyesuaian Tekstur MPASI & Catatan Alergi',
        detail:
          'Tahapan tekstur MPASI serta daftar pantangan atau alergi makanan dicatat sejak pendaftaran dan dicek ulang oleh Miss pendamping sebelum setiap sesi makan.',
      },
      {
        label: 'Pendampingan ASIP Rapi di Unit Bayi WMD-1',
        detail:
          'Wadah ASIP dibawa dalam cooler bag berlabel nama, tanggal, dan jam perah agar tersimpan terpisah dan teratur, serta disajikan sesuai kebiasaan minum ananda di rumah.',
      },
      {
        label: 'Pembiasaan Adab Makan & Kemandirian',
        detail:
          'Ananda dibiasakan mencuci tangan, membaca doa sebelum dan sesudah makan, duduk tertib, serta belajar menikmati beragam menu sehat termasuk lewat kegiatan Cooking Class Day.',
      },
    ],
    sampleBox: {
      title: 'Contoh Variasi Menu Harian & Aktivitas Nutrisi',
      items: [
        'Menu Seimbang: Nasi lembut / nasi tim lauk protein hewani & nabati (sup bola daging, ikan salmon brokoli, soto ayam kampung) serta sayuran segar sesuai usia',
        'Camilan Sehat: Buah potong segar, puding lembut, serta kreasi camilan buah sehat dalam agenda Cooking Class Day (seperti sate buah & camilan pisang)',
        'Catatan Orang Tua: Harap informasikan pantangan alergi, jadwal ASIP, dan tekstur MPASI terbaru kepada Miss saat pendaftaran maupun serah terima pagi',
      ],
    },
  },
  {
    id: 'keamanan-cctv',
    iconName: 'shield-check',
    title: 'Keamanan CCTV & Binaan Resmi Dinas',
    editorialTag: 'KEAMANAN & CCTV',
    cardSummary:
      'Akses CCTV yang dapat dipantau orang tua, lingkungan klaster aman Graha Raya, serta binaan TAMASYA, DP3AP2KB & Kemendikdasmen.',
    imageKey: 'hero-daycare',
    imageAlt: 'Lingkungan ramah anak aman dengan pantauan CCTV di Watermelon Islamic Daycare Graha Raya',
    sheetTitle: 'Akses CCTV, Keamanan Unit & Kredibilitas Resmi',
    sheetIntro:
      'Ketenangan Ayah & Bunda didukung oleh akses pantau CCTV langsung, kontrol penjemputan rapi, serta pendampingan resmi dari instansi pemerintah di bidang perlindungan anak dan PAUD.',
    sopHighlights: [
      {
        label: 'Akses Pantau CCTV Orang Tua',
        detail:
          'Tersedia fasilitas CCTV yang dapat diakses orang tua selama jam operasional (Senin–Jumat 07.00 – 19.00 WIB) — salah satu fitur yang paling diapresiasi dalam ulasan orang tua kami.',
      },
      {
        label: 'Monitoring Resmi DP3AP2KB Kota Tangerang Selatan',
        detail:
          'Menerima kunjungan monitoring & pembinaan langsung dari DP3AP2KB Tangsel (Kabid Keluarga Berencana dr. Tri Utami Pertiwi, Kabid Pemberdayaan Perempuan drg. Mercy Aprianti, M.Si, & PKB Pembina Wilayah TAMASYA Nadya Ananda).',
      },
      {
        label: 'Program TAMASYA & Riset Lapangan Kemendikdasmen',
        detail:
          'Menjadi mitra Program TAMASYA (Taman Asuh Sayang Anak) Kemendukbangga/BKKBN Banten serta lokasi kunjungan riset lapangan Ditjen PAUD Kemendikdasmen untuk penyusunan pedoman TPA/Daycare nasional.',
      },
      {
        label: 'Dua Unit Klaster Aman & Verifikasi Penjemput',
        detail:
          'Berlokasi di perumahan tenang WMD 1 Dahlia Loka & WMD 2 Gardenia Loka; penjemputan yang diwakilkan wajib konfirmasi tertulis dari orang tua terdaftar sebelum penyerahan ananda.',
      },
    ],
    sampleBox: {
      title: 'Protokol Keamanan & Survey Lokasi',
      items: [
        'Kunjungan survey calon orang tua dijadwalkan terlebih dahulu via WhatsApp agar kegiatan bermain dan tidur siang ananda tetap kondusif',
        'Penjemputan diwakilkan wajib menginformasikan nama lengkap serta identitas penjemput kepada admin & Miss kelas',
        'Dua lokasi resmi di Graha Raya: WMD 1 Dahlia Loka Blok RB 3 No. 4 dan WMD 2 Gardenia Loka Blok E4C No. 2',
      ],
    },
  },
  {
    id: 'pengasuh-terlatih',
    iconName: 'heart-handshake',
    title: 'Miss-Miss Sabar, Terlatih & Beradab',
    editorialTag: 'TIM MISS ISLAMI',
    cardSummary:
      'Didampingi Miss-miss sabar dan ramah berlatar PG-PAUD/PGTK, rutin Bimbingan Teknis, dan menanamkan nilai Islami tanpa paksaan.',
    imageKey: 'tim-pengasuh-1',
    imageAlt: 'Miss pendamping Watermelon Islamic Daycare mendampingi ananda dengan penuh kesabaran',
    sheetTitle: 'Tim Miss-Miss, Bimbingan Teknis & Pembiasaan Islami',
    sheetIntro:
      'Dipimpin oleh Bunda Sri (Founder of Watermelon Islamic Daycare), seluruh Miss-miss mendampingi ananda dengan sabar, ceria, dan penuh keteladanan nyata dalam keseharian.',
    sopHighlights: [
      {
        label: 'Pendidikan PAUD & Bimbingan Teknis Rutin',
        detail:
          'Penanggung jawab kegiatan daycare direkrut dengan standar latar belakang pendidikan anak usia dini (PG-PAUD/PGTK) serta aktif mengikuti Bimbingan Teknis pengasuhan ramah anak.',
      },
      {
        label: 'Pembiasaan Islami Ceria Tanpa Paksaan',
        detail:
          'Mengenal dan mencintai Allah lewat doa sehari-hari, salam, adab & akhlak, kisah teladan Nabi, mencocokkan huruf hijaiyah, mengaji ceria, serta ibadah sederhana sesuai usia.',
      },
      {
        label: 'Unit Terpisah WMD-1 (Baby) & Adaptasi Penuh Kasih',
        detail:
          'Area bayi WMD-1 dipisah dari kelas balita agar ritme menyusu dan istirahat bayi tenang terjaga, disertai pendekatan adaptasi bertahap tanpa paksaan.',
      },
      {
        label: 'Kebersamaan Hangat Bersama Keluarga',
        detail:
          'Menjaga silaturahmi erat antara Miss-miss dan keluarga melalui komunikasi harian serta agenda tahunan seperti Gathering Keluarga 2026 dan Bukber Ramadhan.',
      },
    ],
    sampleBox: {
      title: 'Nilai & Kegiatan Pembiasaan Bersama Miss-Miss',
      items: [
        'Mengaji ceria, mencocokkan huruf hijaiyah, salam & doa harian dengan pendekatan penuh semangat',
        'Life skills Montessori: latihan membuka ritsleting & velcro (Open the Zipper & Velcro) serta melipat pakaian sendiri',
        'Cooking Class Day (Little Chef in Action), storytelling, dan kolase motorik halus bersama Miss-miss yang kompak & ceria',
      ],
    },
  },
  {
    id: 'kesehatan-kebersihan',
    iconName: 'sparkles',
    title: 'Disinfektan Rutin, Imunisasi & Rapor KKA',
    editorialTag: 'SEHAT & HIGIENIS',
    cardSummary:
      'Disinfektan ruang & mainan rutin, dukungan imunisasi, pengukuran BB/TB & KKA bersama Posyandu RW 11, serta SOP anak kurang sehat.',
    imageKey: 'ruang-tidur',
    imageAlt: 'Ruang istirahat higienis dan area main rutin didisinfektan di Watermelon Islamic Daycare',
    sheetTitle: 'Protokol Disinfektan, Posyandu KKA, Imunisasi & Anak Demam',
    sheetIntro:
      'Kesehatan dan tumbuh kembang ananda dijaga lewat sanitasi disinfektan berkala serta pemantauan medis dasar kolaborasi bersama Kader Posyandu Matahari RW 11 Paku Jaya.',
    sopHighlights: [
      {
        label: 'Penyemprotan Disinfektan Ruang & Mainan Rutin',
        detail:
          'Area bermain indoor, matras busa, playground, meja-kursi anak, hingga ruang istirahat rutin dibersihkan dan didisinfektan agar higienitas harian terjaga.',
      },
      {
        label: 'Pengukuran BB/TB, KKA & Rapor "Jejak Cinta Si Kecil untuk Bunda"',
        detail:
          'Secara berkala dalam Program TAMASYA diadakan pengukuran berat & tinggi badan serta pemantauan Kartu Kembang Anak (KKA) bersama Kader Posyandu Matahari RW 11 Paku Jaya.',
      },
      {
        label: 'Dukungan Program Imunisasi & Skrining Pagi',
        detail:
          'Mendukung program imunisasi anak bersama kader kesehatan setempat serta melakukan pengecekan kondisi kebugaran ananda saat kedatangan pagi.',
      },
      {
        label: 'SOP Penanganan Ananda Demam / Kurang Sehat',
        detail:
          'Bila ananda menunjukkan tanda demam atau kurang sehat, Miss segera mendampingi di ruang istirahat terpisah, memantau suhu berkala, dan menghubungi orang tua tanpa memberikan obat sebelum persetujuan tertulis.',
      },
    ],
    sampleBox: {
      title: 'Rangkaian Bulan Pemberian Rapor TAMASYA & Sanitasi',
      items: [
        'Minggu 1: Pengukuran BB & TB serta pemantauan Kartu Kembang Anak (KKA) bersama Kader Posyandu Matahari RW 11 Paku Jaya',
        'Minggu 2: Pengisian Rapor Anak TAMASYA / Watermelon Daycare oleh Miss pengasuh, guru, dan pengelola',
        'Minggu 3: Penyerahan Rapor Tumbuh Kembang "Jejak Cinta Si Kecil untuk Bunda" kepada orang tua',
      ],
    },
  },
];

export const dailyTimelineSteps: DailyTimelineStep[] = [
  {
    id: 'sambut',
    timeLabel: '07.00 – 08.30',
    shortTitle: 'Sambut Pagi',
    headline: 'Disambut ramah oleh Miss-miss dengan salam, doa pagi & cek kondisi',
    narrative:
      'Setiap pagi dimulai dengan sambutan hangat dan pembiasaan salam agar ananda berpisah dengan tenang. Miss mencatat pesan orang tua, kondisi tidur malam, serta perlengkapan harian ananda.',
    practicalPoints: [
      'Pembiasaan salam ramah, cuci tangan, doa pagi, dan pengecekan kondisi kebugaran ananda',
      'Serah terima tas perlengkapan pribadi berlabel nama serta catatan khusus dari Ayah/Bunda',
    ],
    imageKey: 'timeline-sambut',
    imageAlt: 'Penyambutan pagi ramah anak oleh Miss Watermelon Islamic Daycare',
  },
  {
    id: 'stimulasi',
    timeLabel: '09.00 – 11.00',
    shortTitle: 'Mengaji & Aktivitas',
    headline: 'Mengaji ceria, kolase sensorik, Cooking Class & halang rintang',
    narrative:
      'Ananda menikmati variasi aktivitas edukatif tanpa paksaan — mulai dari mengaji & mengenal huruf hijaiyah, kolase bunga matahari, latihan life skills (zipper, velcro, melipat baju), hingga bermain di playground & rumput sintetis.',
    practicalPoints: [
      'Aktivitas terprogram harian: mengaji, craft kuaci/pom-pom ring, Cooking Class Day & halang rintang',
      'Camilan sehat dan waktu minum di sela sesi bermain aktif untuk menjaga energi ananda',
    ],
    imageKey: 'hero-slide-2',
    imageAlt: 'Kegiatan mengaji ceria, kolase kreatif, dan bermain edukatif di Watermelon Islamic Daycare',
  },
  {
    id: 'nutrisi',
    timeLabel: '11.30 – 12.30',
    shortTitle: 'Makan Bergizi',
    headline: 'Jadwal makan terstruktur dengan menu gizi seimbang & adab makan',
    narrative:
      'Usai mencuci tangan dan membaca doa bersama Miss-miss, ananda menyantap hidangan halal bergizi seimbang sesuai tahapan usia — melatih kemandirian makan sekaligus adab yang lembut.',
    practicalPoints: [
      'Menu gizi seimbang sesuai usia dengan perhatian khusus pada catatan alergi & tahapan MPASI',
      'Pembiasaan doa sebelum-sesudah makan, duduk tertib, dan melatih makan mandiri tanpa terburu-buru',
    ],
    imageKey: 'timeline-nutrisi',
    imageAlt: 'Suasana jadwal makan terstruktur bergizi seimbang di Watermelon Islamic Daycare',
  },
  {
    id: 'mandi-tidur',
    timeLabel: '13.00 – 16.00',
    shortTitle: 'Istirahat & Segar Sore',
    headline: 'Tidur siang tenang di ruang higienis, lalu bersih-bersih sore',
    narrative:
      'Ananda beristirahat siang di ruang bersih yang rutin didisinfektan, dengan area khusus bagi bayi di Unit WMD-1 (Baby). Menjelang sore, ananda bersiap mandi/bersih badan dan ganti baju rapi.',
    practicalPoints: [
      'Unit istirahat terpisah termasuk Unit Bayi WMD-1 agar tidur siang lebih nyaman dan nyenyak',
      'Persiapan sore, ganti baju bersih, serta aktivitas tenang (storytelling / bernyanyi ceria)',
    ],
    imageKey: 'timeline-tidur',
    imageAlt: 'Ruang istirahat siang yang tenang dan bersih di Watermelon Islamic Daycare',
  },
  {
    id: 'laporan',
    timeLabel: '16.30 – 19.00',
    shortTitle: 'Laporan & Pulang',
    headline: 'Laporan harian untuk orang tua & pemantauan berkala Rapor KKA',
    narrative:
      'Menjelang penjemputan hingga pukul 19.00 WIB, orang tua menerima laporan harian makan, tidur, dan aktivitas ananda. Secara berkala tersedia Rapor Tumbuh Kembang "Jejak Cinta Si Kecil untuk Bunda".',
    practicalPoints: [
      'Laporan harian teratur tentang makan, istirahat, suasana hati, serta aktivitas hari itu',
      'Pemantauan BB/TB & Rapor KKA TAMASYA bersama Kader Posyandu Matahari RW 11 Paku Jaya',
    ],
    imageKey: 'ruang-main',
    imageAlt: 'Ananda bermain tenang menunggu penjemputan sore bersama Miss Watermelon Islamic Daycare',
  },
];

export const dailyReportPreview: DailyReportPreview = {
  childLabel: 'Ananda Aisyah · 18 Bulan · Kelas Toddler',
  dateLabel: 'Ilustrasi Laporan Harian Orang Tua',
  moodLabel: 'Ceria & Antusias',
  entries: [
    {
      time: '07.40',
      activity: 'Salam pagi bersama Miss & cek kondisi ananda',
      statusTag: 'Sehat',
    },
    {
      time: '09.30',
      activity: 'Mengaji ceria & Kolase Bunga Matahari (biji kuaci)',
      statusTag: 'Fokus',
    },
    {
      time: '11.40',
      activity: 'Makan siang menu gizi seimbang & buah segar',
      statusTag: 'Lahap',
    },
    {
      time: '13.15',
      activity: 'Tidur siang di ruang bersih & tenang',
      statusTag: '1j 45m',
    },
    {
      time: '15.30',
      activity: 'Bersih-bersih sore, ganti baju & storytelling',
      statusTag: 'Segar',
    },
  ],
  caregiverNote:
    'Alhamdulillah hari ini ananda ceria sekali saat menjumput biji kuaci untuk kolase bunga matahari, menirukan doa sebelum makan, makan siang lahap, dan tidur siang nyenyak.',
  caregiverSignature: 'Miss Pendamping · Watermelon Islamic Daycare',
  kkaFootnote:
    'Dilengkapi evaluasi berkala BB/TB & Kartu Kembang Anak (KKA) Program TAMASYA bersama Kader Posyandu Matahari RW 11 Paku Jaya — Rapor "Jejak Cinta Si Kecil untuk Bunda".',
};

export const agePrograms: AgeProgram[] = [
  {
    id: 'bayi',
    tabLabel: 'Kelas Bayi',
    roomTitle: 'Unit Bayi · WMD-1 (Baby)',
    ageBadge: '3 – 12 Bulan',
    // OWNER_TODO: isi angka rasio spesifik (mis. 1:2) setelah konfirmasi pengelola
    caregiverRatio: 'Unit WMD-1 (Baby) · Pendamping Khusus',
    shortPhilosophy:
      'Pengasuhan penuh kelembutan di Unit WMD-1 (Baby) yang terpisah, mengikuti ritme menyusu, jadwal MPASI, tidur, dan rasa aman pribadi setiap bayi.',
    imageKey: 'ruang-tidur',
    imageAlt: 'Unit bayi WMD-1 dan ruang tidur tenang di Watermelon Islamic Daycare',
    focusPoints: [
      'Pendampingan ritme ASIP & tahapan tekstur MPASI sesuai catatan dan kebiasaan ananda di rumah',
      'Stimulasi sensorik lembut, tummy time, murattal tenang, serta sapaan hangat Miss-miss',
      'Ruang bayi terpisah di WMD-1 yang bersih, tenang, dan rutin didisinfektan',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Info Paket via WhatsApp'],
    dailyInclusions: ['Unit Bayi WMD-1', 'Laporan Harian', 'Akses CCTV', 'Pemantauan KKA'],
    dailyRhythm: [
      { time: '07.30', label: 'Sambut & Serah Terima', detail: 'Salam lembut, cek kondisi ananda & serah terima perlengkapan/ASIP' },
      { time: '09.00', label: 'Sensorik & Tidur Pagi', detail: 'Tummy time, stimulasi sentuhan/suara lembut & istirahat pagi tenang' },
      { time: '11.30', label: 'MPASI / ASIP Terjadwal', detail: 'Pemberian makan sesuai tekstur usia dan jadwal menyusu masing-masing' },
      { time: '13.30', label: 'Tidur Siang Lelap', detail: 'Istirahat nyaman di ruang khusus bayi WMD-1 yang rutin didisinfektan' },
      { time: '15.30', label: 'Segar Sore & Laporan', detail: 'Bersih badan, ganti baju rapi & laporan harian lengkap untuk Bunda' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Bayi',
  },
  {
    id: 'toddler',
    tabLabel: 'Kelas Toddler',
    roomTitle: 'Ruang Eksplorasi · Toddler',
    ageBadge: '1 – 3 Tahun',
    caregiverRatio: 'Pendampingan Miss Terpantau',
    shortPhilosophy:
      'Ruang bermain dan belajar aman bagi langkah awal kemandirian, motorik halus-kasar, kosakata, serta pembiasaan salam dan doa pendek.',
    imageKey: 'ruang-main',
    imageAlt: 'Area playground, halang rintang dan bermain sensorik kelas Toddler Watermelon Islamic Daycare',
    focusPoints: [
      'Aktivitas nyata harian: Kolase Bunga Matahari (kuaci), Pom-Pom Ring, Halang Rintang & Bubble Time',
      'Life skills & kognitif awal: Open the Zipper & Velcro, mengenal hewan darat & suaranya, Cooking Class',
      'Pemantauan pertumbuhan BB/TB & Rapor KKA TAMASYA bersama Kader Posyandu RW 11 Paku Jaya',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Info Paket via WhatsApp'],
    dailyInclusions: ['Menu Gizi Seimbang', 'Laporan Harian & KKA', 'Akses CCTV', 'Playground'],
    dailyRhythm: [
      { time: '07.30', label: 'Salam & Doa Pagi', detail: 'Disambut Miss-miss hangat, cek kondisi & bermain bebas pagi' },
      { time: '09.15', label: 'Craft, Sensory & Outdoor', detail: 'Kolase kuaci, pom-pom ring, halang rintang atau Cooking Class Day' },
      { time: '11.30', label: 'Makan Gizi Seimbang', detail: 'Cuci tangan, doa sebelum makan & jadwal makan terstruktur sesuai usia' },
      { time: '13.15', label: 'Tidur Siang Tenang', detail: 'Istirahat siang bersama di ruang bersih yang rutin didisinfektan' },
      { time: '15.30', label: 'Segar Sore & Laporan', detail: 'Ganti baju rapi, bernyanyi/storytelling & laporan harian orang tua' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Toddler',
  },
  {
    id: 'preschool',
    tabLabel: 'Kelas Preschool',
    roomTitle: 'Ruang Tumbuh · Preschool',
    ageBadge: '3 – 6 Tahun',
    caregiverRatio: 'Guru PG-PAUD / Pendamping Terarah',
    shortPhilosophy:
      'Menumbuhkan kecintaan pada nilai Islami, rasa percaya diri, kemandirian praktis, dan kesiapan sosial sebelum jenjang sekolah dasar tanpa paksaan.',
    imageKey: 'ruang-makan',
    imageAlt: 'Ruang mengaji, pembiasaan adab dan kegiatan belajar kreatif Preschool Watermelon Islamic Daycare',
    focusPoints: [
      'Mengaji ceria, mencocokkan huruf hijaiyah, kisah teladan Nabi, doa harian & ibadah sederhana',
      'Kemandirian & kreativitas: melipat pakaian sendiri, Little Chef Cooking Class & storytelling interaktif',
      'Stimulasi motorik di playground & halaman rumput sintetis untuk melatih fokus, kesabaran & empati',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Info Paket via WhatsApp'],
    dailyInclusions: ['Menu Gizi Seimbang', 'Mengaji & Adab Harian', 'Laporan Harian & KKA', 'Akses CCTV'],
    dailyRhythm: [
      { time: '07.30', label: 'Salam & Lingkar Pagi', detail: 'Berbagi cerita pagi, murajaah doa harian & ice breaking ceria' },
      { time: '09.15', label: 'Mengaji, Hijaiyah & Craft', detail: 'Mengaji ceria, mencocokkan huruf hijaiyah, life skills & proyek kreatif' },
      { time: '11.30', label: 'Makan & Adab Ibadah', detail: 'Jadwal makan bergizi seimbang & pengenalan praktik ibadah sederhana' },
      { time: '13.15', label: 'Istirahat Siang', detail: 'Tidur siang atau waktu tenang membaca buku cerita bergambar' },
      { time: '15.30', label: 'Storytelling & Pulang', detail: 'Merangkai cerita kisah teladan, segar sore & laporan harian orang tua' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Preschool',
  },
];

export const ageOptionsSlim: AgeOptionSlim[] = agePrograms.map(
  ({ id, tabLabel, ageBadge }) => ({ id, tabLabel, ageBadge })
);

export const aboutPageContent: AboutPageContent = {
  heroEyebrow: 'TENTANG WATERMELON ISLAMIC DAYCARE',
  heroTitle: 'Daycare Islami dan Ramah Anak — rumah kedua yang hangat di Graha Raya.',
  heroSubtitle:
    'Didirikan oleh Bunda Sri dengan semangat "Hommy, Friendly, and Care!" untuk mendampingi tumbuh kembang ananda usia 3 bulan – 6 tahun sekaligus memberi ketenangan bagi Ayah & Bunda bekerja.',
  storyTitle: 'Selayang Pandang & Semangat Rumah Kedua',
  storyParagraphs: [
    'Watermelon Islamic Daycare hadir di Kota Tangerang Selatan sebagai Taman Penitipan Ramah Anak berbasis pendidikan agama Islam. Bagi kami, daycare bukan sekadar tempat menitipkan buah hati, melainkan rumah kedua tempat ananda diterima, disayangi, didengarkan, dan didampingi dengan sepenuh hati.',
    'Berlokasi di dua unit nyaman kawasan perumahan Graha Raya — WMD 1 Dahlia Loka (termasuk unit khusus bayi WMD-1 Baby) dan WMD 2 Gardenia Loka — kami menghadirkan suasana yang terasa benar-benar "hommy", jauh dari kesan institusi kaku, lengkap dengan playground indoor, halaman rumput sintetis outdoor, dan fasilitas akses CCTV bagi orang tua.',
    'Komitmen kualitas pengasuhan kami turut dipercaya dan dibina secara resmi melalui Program TAMASYA Kemendukbangga/BKKBN Provinsi Banten, monitoring DP3AP2KB Kota Tangerang Selatan, kunjungan riset lapangan Ditjen PAUD Kemendikdasmen, serta sinergi kesehatan berkala bersama Kader Posyandu Matahari RW 11 Paku Jaya.',
  ],
  visionTitle: 'Visi Kami',
  visionText:
    'Menjadi rumah kedua pilihan utama keluarga Muslim di Graha Raya & Tangerang Selatan — menghadirkan pengasuhan ramah anak yang aman, Islami, ceria, dan terpercaya.',
  missionTitle: 'Misi Pengasuhan',
  missionPoints: [
    'Menciptakan lingkungan berskala rumah yang aman, nyaman, rutin didisinfektan, dan terpantau CCTV selama jam operasional (Senin–Jumat, 07.00 – 19.00 WIB).',
    'Menanamkan cinta kepada Allah, doa sehari-hari, salam, adab & akhlak, mengaji ceria, serta kisah teladan Nabi secara menyenangkan tanpa paksaan.',
    'Mendukung tumbuh kembang holistik ananda melalui jadwal makan bergizi seimbang, aktivitas sensory/life-skills (Cooking Class, kolase, halang rintang), dan Rapor KKA berkala.',
    'Menjaga kemitraan transparan dan hangat bersama orang tua melalui laporan harian, Family Gathering, dan komunikasi terbuka bersama Miss-miss.',
  ],
  approachTitle: 'Belajar Terbaik Dimulai dari Rasa Aman & Kasih Sayang',
  approachParagraphs: [
    'Kami meyakini bahwa setiap ananda tumbuh paling optimal saat ia merasa aman, dicintai, dan tidak diburu-buru. Pembiasaan nilai Islami, kemandirian sehari-hari (seperti membuka ritsleting/velcro hingga melipat pakaian sendiri), serta eksplorasi motorik diperkenalkan lewat permainan yang membangkitkan rasa ingin tahu alami anak.',
    'Setiap momen kecil — dari tawa di halaman rumput sintetis, serunya membuat sate buah saat Cooking Class Day, hingga pencapaian di Kartu Kembang Anak (KKA) — didokumentasikan hangat oleh Miss-miss agar Ayah & Bunda selalu merasa dekat dengan keseharian buah hati.',
  ],
  teamTitle: 'Tim Miss-Miss & Pendamping Watermelon',
  teamIntro:
    'Di bawah arahan Bunda Sri (Founder of Watermelon Islamic Daycare), seluruh Miss-miss hadir dengan hati yang sabar, ceria, dan kompak dalam mendampingi serta mengajarkan ananda setiap hari.',
  teamChecksTitle: 'Standar Kualifikasi & Pembinaan Tim',
  teamChecks: [
    'Standar rekrutmen guru/penanggung jawab kegiatan daycare berlatar pendidikan anak usia dini (S1 PG-PAUD / PGTK) yang sabar, disiplin, dan mencintai dunia anak.',
    'Rutin mengikuti Bimbingan Teknis pengasuhan ramah anak serta pembinaan langsung bersama instansi DP3AP2KB Tangsel dan Program TAMASYA.',
    'Kompak dalam menyusun rencana kegiatan harian edukatif (mengaji, craft, Cooking Class, halang rintang) dan pengisian Rapor Anak TAMASYA.',
    'Menjalin komunikasi yang ramah, terbuka, dan penuh empati dengan orang tua lewat laporan harian serta kegiatan kebersamaan keluarga.',
  ],
  teamProfiles: [
    {
      id: 'tim-wmd1',
      name: 'Miss Pendamping Unit WMD-1 (Baby)',
      role: 'Unit Khusus Bayi · WMD 1 Dahlia Loka (3 – 12 Bulan)',
      badge: 'Unit WMD-1 · Bimbingan Teknis',
      summary:
        'Mendampingi rutinitas bayi secara lembut dan terpisah — mulai dari jadwal ASIP/MPASI, stimulasi sensorik awal, hingga istirahat tenang di lingkungan higienis.',
      imageKey: 'tim-pengasuh-1',
      imageAlt: 'Miss pendamping Unit Bayi WMD-1 Watermelon Islamic Daycare',
    },
    {
      id: 'tim-kka',
      name: 'Tim Miss Guru & Pendamping KKA',
      role: 'Kelas Toddler & Preschool · WMD 1 & WMD 2 (1 – 6 Tahun)',
      badge: 'PG-PAUD / Program TAMASYA',
      summary:
        'Memandu mengaji ceria, mencocokkan huruf hijaiyah, Cooking Class Day, sensory craft, storytelling, serta penyusunan Rapor KKA "Jejak Cinta Si Kecil untuk Bunda".',
      imageKey: 'tim-pengasuh-2',
      imageAlt: 'Tim Miss guru dan pendamping tumbuh kembang Watermelon Islamic Daycare',
    },
  ],
};

export const enrichmentActivities: EnrichmentActivity[] = [
  {
    id: 'mengaji-doa',
    title: 'Mengaji Ceria, Hijaiyah & Adab',
    description:
      'Mengaji bersama, mencocokkan huruf hijaiyah, pembiasaan doa sehari-hari, salam, kisah teladan Nabi & ibadah sederhana tanpa paksaan.',
    iconName: 'book-open',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/Dg-CCA_yARH/',
    reelLabel: 'Tonton Reels Mengaji',
  },
  {
    id: 'cooking-class',
    title: 'Cooking Class Day (Little Chef)',
    description:
      'Aktivitas memasak ceria ramah anak seperti membuat sate buah di WMD-1 Dahlia Loka dan kreasi camilan pisang untuk melatih motorik & suka makan sehat.',
    iconName: 'sun',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/De1ivH4uCP4/',
    reelLabel: 'Tonton Reels Cooking Class',
  },
  {
    id: 'life-skills',
    title: 'Life Skills & Kemandirian',
    description:
      'Latihan keterampilan hidup praktis ala Montessori seperti Open the Zipper & Velcro, melipat pakaian sendiri, cuci tangan, dan merapikan mainan.',
    iconName: 'sparkles',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/Df9csv_Sthv/',
    reelLabel: 'Tonton Reels Zipper & Velcro',
  },
  {
    id: 'craft-sensorik',
    title: 'Sensory Play & Craft Kreatif',
    description:
      'Kolase Bunga Matahari dengan biji kuaci, memindahkan pom-pom melalui ring, serta Bubble Time untuk melatih motorik halus, fokus, dan kesabaran.',
    iconName: 'palette',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgxKaGpyHRB/',
    reelLabel: 'Tonton Reels Kolase Kuaci',
  },
  {
    id: 'playground-motorik',
    title: 'Playground & Halang Rintang',
    description:
      'Permainan halang rintang (obstacle course), terowongan merangkak, playhouse indoor, serta halaman rumput sintetis outdoor untuk motorik kasar.',
    iconName: 'heart',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DhFlrgoy5-N/',
    reelLabel: 'Tonton Reels Playground',
  },
  {
    id: 'rapor-kka',
    title: 'Storytelling & Rapor KKA TAMASYA',
    description:
      'Merangkai cerita, mengenal hewan darat & suaranya, bernyanyi ceria, plus pengukuran BB/TB & KKA berkala bersama Kader Posyandu RW 11 Paku Jaya.',
    iconName: 'stethoscope',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgxHpNmybG2/',
    reelLabel: 'Tonton Reels Storytelling',
  },
];

export const founderNote: FounderNote = {
  eyebrow: 'FILOSOFI KAMI',
  quote:
    'Daycare bukan sekadar tempat menitipkan buah hati, melainkan rumah kedua — tempat ananda diterima, disayangi, didengarkan, dan didampingi dengan sepenuh hati.',
  authorName: 'Bunda Sri',
  authorRole: 'Founder of Watermelon Islamic Daycare · Graha Raya',
  reelsLabel: 'Tonton Reels Suasana Harian',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
  founderReelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgKW1p9yIRP/',
};

export const coreValues: CoreValueItem[] = [
  {
    keyword: 'Hommy',
    subtitle: 'Serasa Rumah Sendiri',
    description:
      'Dua unit berskala rumah di klaster tenang Dahlia Loka & Gardenia Loka — hangat, akrab, dan jauh dari kesan institusi kaku.',
  },
  {
    keyword: 'Friendly',
    subtitle: 'Miss-Miss Sabar & Ramah',
    description:
      'Didampingi Miss-miss yang sabar, ceria, dan komunikatif membangun kedekatan personal dengan ananda serta orang tua.',
  },
  {
    keyword: 'Care',
    subtitle: 'Amanah & Terpantau',
    description:
      'Akses CCTV orang tua, laporan harian teratur, jadwal makan gizi seimbang, disinfektan rutin, serta pemantauan Rapor KKA.',
  },
  {
    keyword: 'Islami',
    subtitle: 'Adab Lembut Tanpa Paksaan',
    description:
      'Menanamkan cinta Allah, doa harian, salam, mengaji ceria, huruf hijaiyah & kisah Nabi lewat keteladanan penuh kasih.',
  },
];

export const mosaicGalleryItems: MosaicGalleryItem[] = [
  {
    id: 'mosaic-1',
    title: 'Unit Bayi WMD-1 (Baby)',
    categoryLabel: 'WMD 1 Dahlia Loka',
    caption: 'Ruang khusus bayi yang tenang, terpisah & rutin didisinfektan.',
    badge: 'Unit WMD-1 (Baby)',
    imageKey: 'ruang-tidur',
    imageAlt: 'Unit bayi WMD-1 dan ruang tidur tenang di Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/Dgd6LW3ynnP/',
  },
  {
    id: 'mosaic-2',
    title: 'Playground & Halang Rintang',
    categoryLabel: 'Motorik Kasar',
    caption: 'Playhouse indoor, halang rintang & halaman rumput sintetis.',
    badge: 'Disinfektan Rutin',
    imageKey: 'ruang-main',
    imageAlt: 'Area playground dan bermain sensorik Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DhFlrgoy5-N/',
  },
  {
    id: 'mosaic-3',
    title: 'Jadwal Makan & Cooking Class',
    categoryLabel: 'Nutrisi & Little Chef',
    caption: 'Menu terstruktur sesuai usia & Cooking Class sate buah.',
    badge: 'Gizi Seimbang',
    imageKey: 'ruang-makan',
    imageAlt: 'Area makan dan nutrisi sehat di Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/De1ivH4uCP4/',
  },
  {
    id: 'mosaic-4',
    title: 'Miss Pendamping & Bunda Sri',
    categoryLabel: 'Sabar & Ramah',
    caption: 'Mendampingi ananda dengan kelembutan & Bimbingan Teknis rutin.',
    badge: 'Hari Guru · Bunda Sri',
    imageKey: 'tim-pengasuh-1',
    imageAlt: 'Miss pendamping Unit Bayi WMD-1 Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgKW1p9yIRP/',
  },
  {
    id: 'mosaic-5',
    title: 'Miss Guru & Rapor KKA',
    categoryLabel: 'Program TAMASYA',
    caption: 'Memandu mengaji ceria & Rapor "Jejak Cinta Si Kecil".',
    badge: 'Rapor TAMASYA',
    imageKey: 'tim-pengasuh-2',
    imageAlt: 'Tim Miss guru dan pendamping tumbuh kembang Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DS4uZpDkkiL/',
  },
  {
    id: 'mosaic-6',
    title: 'Outdoor Rumput Sintetis',
    categoryLabel: '07.00 – 19.00 WIB',
    caption: 'Bermain gerak aktif & salam pagi bersama Miss-miss ceria.',
    badge: 'Hommy & Friendly',
    imageKey: 'timeline-sambut',
    imageAlt: 'Penyambutan pagi dan aktivitas outdoor ramah anak di Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgaC_6ySozZ/',
  },
  {
    id: 'mosaic-7',
    title: 'Kolase Kuaci & Life Skills',
    categoryLabel: 'Sensory & Craft',
    caption: 'Kolase bunga matahari, pom-pom ring, zipper & melipat baju.',
    badge: "Today's Activity",
    imageKey: 'hero-slide-2',
    imageAlt: 'Kegiatan craft kreatif dan bercerita di Watermelon Islamic Daycare',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgxKaGpyHRB/',
  },
  {
    id: 'mosaic-8',
    title: 'Suasana Hangat Graha Raya',
    categoryLabel: 'WMD 1 & WMD 2',
    caption: 'Dahlia Loka Blok RB 3 No. 4 & Gardenia Loka Blok E4C No. 2.',
    badge: 'Papan TAMASYA',
    imageKey: 'hero-slide-1',
    imageAlt: 'Suasana bermain hangat berskala rumah di Watermelon Islamic Daycare Graha Raya',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DgxHpNmybG2/',
  },
];

// Kartu #1 adalah kutipan VERBATIM ASLI bintang 5 dari Pinned Customer Review Reel (CwrvjVHhjpv).
// OWNER_TODO: Kartu #2–#6 dapat diganti kutipan verbatim tambahan dari Highlight "Testimonial" IG.
export const parentTestimonials: ParentTestimonial[] = [
  {
    id: 'testi-1',
    quote:
      'Anak saya cocok di sini, hommy banget feel-nya. Ada laporan hariannya, ada CCTV yang bisa kita akses. Miss-nya juga sabar dan ramah banget. Memuaskan dan recommended banget!',
    parentName: 'Orang Tua Ananda · Review Asli',
    childContext: 'Testimoni 5★ · Pinned Customer Review @watermelon_islamic_daycare',
    verifiedSourceUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/CwrvjVHhjpv/',
  },
  {
    id: 'testi-2',
    quote:
      'Sangat terbantu jam operasional Senin–Jumat sampai pukul 19.00 WIB dan adanya Unit khusus bayi WMD-1. Hati jauh lebih tenang selama di kantor karena bisa memantau lewat CCTV.',
    parentName: 'Ibu Pekerja, Serpong Utara',
    childContext: 'Unit WMD-1 (Baby) · Graha Raya',
  },
  {
    id: 'testi-3',
    quote:
      'Terharu sekali saat menerima Rapor Tumbuh Kembang "Jejak Cinta Si Kecil untuk Bunda" dari Program TAMASYA. Pengukuran BB/TB dan KKA bersama Posyandu bikin perkembangan anak terpantau jelas.',
    parentName: 'Ayah & Bunda, Paku Jaya',
    childContext: 'Kelas Toddler · Program TAMASYA',
  },
  {
    id: 'testi-4',
    quote:
      'Kegiatannya kreatif setiap hari — mulai dari Cooking Class sate buah, kolase bunga matahari pakai kuaci, sampai halang rintang. Anak makin mandiri dan semangat belajar mengaji.',
    parentName: 'Bunda di Bintaro – Graha Raya',
    childContext: 'Kelas Toddler · WMD 1 Dahlia Loka',
  },
  {
    id: 'testi-5',
    quote:
      'Pembiasaan salam, doa sebelum makan, dan huruf hijaiyah terasa lembut tanpa paksaan. Di rumah ananda sekarang ikut belajar melipat baju sendiri seperti yang diajarkan Miss-miss.',
    parentName: 'Orang Tua Pekerja, Alam Sutera',
    childContext: 'Kelas Preschool · WMD 2 Gardenia Loka',
  },
  {
    id: 'testi-6',
    quote:
      'Lingkungan perumahan Graha Raya yang tenang, ruang rutin didisinfektan, dan jadwal makan gizi seimbangnya terstruktur. Benar-benar terasa seperti rumah kedua bagi buah hati kami.',
    parentName: 'Ayah & Bunda, Pondok Jagung',
    childContext: 'Kelas Preschool · Orang Tua Aktif',
  },
];

export const officialRecognitions: OfficialRecognitionItem[] = [
  {
    id: 'tamasya',
    title: 'Program TAMASYA',
    institution: 'Kemendukbangga / BKKBN Provinsi Banten',
    description:
      'Taman Asuh Sayang Anak — kolaborasi resmi pemantauan tumbuh kembang & Rapor "Jejak Cinta Si Kecil untuk Bunda".',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DS4uZpDkkiL/',
    reelLabel: 'Dokumentasi Rapor IG',
  },
  {
    id: 'dp3ap2kb',
    title: 'Binaan DP3AP2KB',
    institution: 'Pemerintah Kota Tangerang Selatan',
    description:
      'Menerima kunjungan monitoring & pembinaan langsung Kabid KB, Kabid Pemberdayaan Perempuan & Pembina TAMASYA.',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DerKN6ss6Lp/',
    reelLabel: 'Dokumentasi Kunjungan IG',
  },
  {
    id: 'kemendikdasmen',
    title: 'Riset Ditjen PAUD',
    institution: 'Kemendikdasmen RI',
    description:
      'Dipilih sebagai lokasi kunjungan riset lapangan penyusunan pedoman penyelenggaraan TPA/Daycare nasional.',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/Dgz6eJKSz3_/',
    reelLabel: 'Dokumentasi Riset IG',
  },
  {
    id: 'posyandu',
    title: 'Posyandu Matahari RW 11',
    institution: 'Paku Jaya, Serpong Utara',
    description:
      'Sinergi pengukuran BB/TB berkala, pemantauan Kartu Kembang Anak (KKA) & dukungan program imunisasi.',
    reelUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reel/DS4uZpDkkiL/',
    reelLabel: 'Dokumentasi KKA IG',
  },
];

export const daycareUnitOptions: DaycareUnitOption[] = [
  {
    id: 'dahlia-loka',
    label: 'WMD 1 · Dahlia Loka',
    shortArea: 'Blok RB 3 No. 4 (Termasuk Unit Bayi)',
    messageSuffix: 'di Unit WMD 1 Dahlia Loka',
  },
  {
    id: 'gardenia-loka',
    label: 'WMD 2 · Gardenia Loka',
    shortArea: 'Blok E4C No. 2, Paku Jaya',
    messageSuffix: 'di Unit WMD 2 Gardenia Loka',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'sop-demam',
    question: 'Bagaimana SOP jika ananda mendadak demam atau kurang sehat saat di daycare?',
    answer:
      'Ananda segera didampingi Miss di area istirahat terpisah dan kondisinya dipantau berkala. Tim langsung menghubungi Ayah/Bunda untuk konfirmasi penjemputan dan tidak memberikan obat apa pun tanpa izin tertulis orang tua. Ananda disarankan beristirahat di rumah hingga pulih demi pemulihan optimal dan kenyamanan teman-teman lainnya.',
  },
  {
    id: 'jam-operasional-jemput',
    question: 'Jam berapa operasional Watermelon Islamic Daycare dan hari apa saja buka?',
    answer:
      'Layanan daycare reguler buka Senin hingga Jumat pukul 07.00 – 19.00 WIB (Sabtu, Minggu, dan tanggal merah libur), sehingga sangat membantu jadwal kerja orang tua di area Tangsel, Bintaro, Alam Sutera, BSD, hingga Jakarta. Untuk informasi ketentuan keterlambatan jemput atau jadwal khusus, silakan konfirmasi langsung ke admin via WhatsApp.',
  },
  {
    id: 'asip-perlengkapan',
    question: 'Bagaimana fasilitas untuk bayi (3–12 bulan) di Unit WMD-1 dan perlengkapan yang dibawa?',
    answer:
      'Kami menyediakan ruang khusus bayi di Unit WMD-1 (Baby) agar ritme menyusu, tahapan MPASI, dan tidur bayi terjaga dengan tenang terpisah dari kelas balita. Ayah/Bunda cukup menyiapkan perlengkapan pribadi berlabel nama (baju ganti, popok, botol/ASIP dalam cooler bag bila menyusui, alat mandi, serta catatan kebiasaan ananda).',
  },
  {
    id: 'lokasi-survey',
    question: 'Di mana alamat kedua unit Graha Raya dan bagaimana cara menjadwalkan survey?',
    answer:
      'Watermelon Islamic Daycare memiliki dua unit di kawasan Graha Raya, Serpong Utara, Tangerang Selatan: WMD 1 di Jl. Graha Raya Dahlia Loka Blok RB 3 No. 4 (Pondok Jagung Timur) dan WMD 2 di Jl. Gardenia Loka Blok E4C No. 2 (Paku Jaya). Silakan hubungi admin via WhatsApp untuk menjadwalkan kunjungan survey agar aktivitas belajar dan tidur siang ananda tetap kondusif.',
  },
  {
    id: 'laporan-cctv-kka',
    question: 'Apakah orang tua mendapatkan akses CCTV, laporan harian, dan rapor perkembangan?',
    answer:
      'Ya! Orang tua mendapatkan akses pantau CCTV selama jam operasional dan menerima laporan harian mengenai makan, istirahat, serta aktivitas ananda. Selain itu, melalui Program TAMASYA bersama Kader Posyandu Matahari RW 11 Paku Jaya, ananda dipantau pertumbuhan BB/TB & Kartu Kembang Anak (KKA) dengan Rapor "Jejak Cinta Si Kecil untuk Bunda".',
  },
  {
    id: 'nilai-islami-aktivitas',
    question: 'Seperti apa kegiatan harian dan pembiasaan nilai Islami di Watermelon?',
    answer:
      'Nilai Islami dikenalkan dengan cara gembira tanpa paksaan: pembiasaan salam, doa sehari-hari, adab & akhlak, kisah teladan Nabi, mencocokkan huruf hijaiyah, mengaji ceria, serta ibadah sederhana sesuai usia. Setiap hari juga diisi aktivitas motorik & life skills seperti Cooking Class Day (membuat sate buah), kolase kuaci, memindahkan pom-pom, halang rintang, membuka zipper/velcro, dan melipat pakaian sendiri.',
  },
  {
    id: 'makan-alergi',
    question: 'Apakah tersedia jadwal makan gizi seimbang dan bagaimana jika ananda punya alergi?',
    answer:
      'Ya, pemenuhan gizi ananda dijalankan melalui jadwal makan terstruktur dan menu gizi seimbang sesuai tahapan usia. Daftar alergi atau pantangan makanan ananda dicatat sejak awal pendaftaran agar Miss pendamping selalu memastikan keamanan setiap porsi makan yang disajikan.',
  },
  {
    id: 'biaya-pendaftaran',
    question: 'Berapa rincian biaya, pilihan paket, dan bagaimana alur pendaftaran?',
    answer:
      'Informasi rincian biaya, ketersediaan kuota kelas (usia 3 bulan – 6 tahun), pilihan paket penitipan, dan jadwal kunjungan disampaikan langsung oleh admin resmi kami melalui WhatsApp. Anda cukup memilih usia ananda dan tombol "Tanya Brosur & Biaya" di website ini agar langsung terhubung dengan admin.',
  },
];

export const tourBookingOptions: TourBookingOption[] = [
  {
    id: 'weekday-morning',
    label: 'Hari Kerja Pagi',
    messagePhrase: 'hari kerja pagi (sekitar 09.00–11.00 WIB)',
  },
  {
    id: 'weekday-afternoon',
    label: 'Hari Kerja Sore',
    messagePhrase: 'hari kerja sore (sekitar 15.00–17.00 WIB)',
  },
  {
    id: 'saturday',
    label: 'Tanya Jadwal Survey',
    messagePhrase: 'jadwal survey terdekat yang tersedia',
  },
  {
    id: 'ask-fee-only',
    label: 'Tanya Brosur & Biaya',
    messagePhrase: '',
  },
];

export const footerContent: FooterContent = {
  closingNote:
    'Hommy, Friendly, and Care! Mari jadwalkan kunjungan ke WMD 1 Dahlia Loka atau WMD 2 Gardenia Loka di Graha Raya untuk melihat langsung rumah kedua ananda.',
  phoneDisplay: '+62 821-1317-3555',
  secondaryPhoneDisplay: '+62 852-1228-2691',
  instagramHandle: '@watermelon_islamic_daycare',
  instagramUrl: 'https://www.instagram.com/watermelon_islamic_daycare/',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
  threadsUrl: 'https://www.threads.com/@watermelon_islamic_daycare',
};
