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
 * CHECKLIST PEMBARUAN KONTEN ASLI (OWNER HANDOFF — CUKUP EDIT FILE INI SAJA)
 * ============================================================================
 * 1. Foto Asli (12 file .webp di src/assets/images/): Timpa langsung dengan
 *    foto asli Watermelon Islamic Daycare menggunakan nama file yang sama.
 * 2. Profil Founder: Perbarui `founderNote.authorName` & `founderNote.quote`
 *    sesuai Highlight "Profil Founder" IG @watermelon_islamic_daycare.
 * 3. Rasio Pengasuh & Tarif Lembur: Isi rasio angka pasti pada
 *    `agePrograms[].caregiverRatio` dan tarif lembur pada FAQ `jam-operasional-jemput`.
 * 4. Testimoni Verbatim: Ganti 6 kartu `parentTestimonials` dengan kutipan asli
 *    dari Highlight "Testimonial" IG @watermelon_islamic_daycare.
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
    'Taman penitipan ramah anak berbasis pendidikan agama Islam di Graha Raya, Tangerang Selatan — rumah kedua yang hangat, aman, dan terukur untuk usia 3 bulan hingga 6 tahun.',
  ageRangeLabel: 'USIA 3 BULAN – 6 TAHUN · GRAHA RAYA',
  whatsappNumber: '6282113173555',
  secondaryWhatsappNumber: '6285212282691',
  address: {
    street: 'Jl. Graha Raya Dahlia Loka Blok RB 3 No. 4',
    district: 'Pondok Jagung Timur, Serpong Utara',
    city: 'Kota Tangerang Selatan, Banten 15326',
    landmark: 'Kawasan perumahan tenang Graha Raya, akses mudah menuju Bintaro, Alam Sutera & Serpong',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Watermelon+Islamic+Daycare+Graha+Raya+Dahlia+Loka+Tangerang+Selatan',
    coordinates: { lat: -6.2465, lng: 106.669 },
  },
  secondaryUnit: {
    name: 'Unit 2 · Gardenia Loka',
    street: 'Jl. Gardenia Loka No. 2 Blok E4C',
    district: 'Graha Raya, Paku Jaya, Serpong Utara',
    phoneDisplay: '+62 852-1228-2691',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Watermelon+Islamic+Daycare+Gardenia+Loka+Graha+Raya+Tangerang+Selatan',
  },
  operatingHours: {
    weekdays: 'Senin – Jumat, 07.00 – 19.00 WIB',
    saturday: 'Sabtu (Kunjungan Survey dengan Janji Temu)',
  },
  trustBadges: [
    'Akses CCTV Real-Time',
    'Islami & Pro-ASI',
    'Makan Segar Non-MSG',
    'Laporan Harian & KKA',
    'Program TAMASYA',
  ],
};

export const navLinks: NavLinkItem[] = [
  { label: 'tentang kami', href: '/tentang-kami' },
  { label: 'program & kelas', href: '/program' },
  { label: 'rutinitas', href: '/#rutinitas' },
  { label: 'pilar & sop', href: '/#standar' },
  { label: 'faq', href: '/faq' },
  { label: 'lokasi', href: '/#lokasi' },
];

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-rumah-kedua',
    imageKey: 'hero-slide-1',
    eyebrow: 'WATERMELON ISLAMIC DAYCARE · GRAHA RAYA',
    headline: 'Rumah kedua yang hangat dan Islami untuk tumbuh kembang buah hati Anda.',
    subheadline:
      'Usia 3 bulan – 6 tahun · Jam operasional 07.00 – 19.00 WIB · Hommy, Friendly, and Care!',
    imageAlt: 'Pengasuh Watermelon Islamic Daycare mendampingi anak bermain balok kayu di ruang terang penuh sinar matahari',
  },
  {
    id: 'slide-bermain-belajar',
    imageKey: 'hero-slide-2',
    eyebrow: 'BELAJAR SAMBIL BERMAIN TANPA PAKSAAN',
    headline: 'Setiap hari mengalir lewat adab lembut, eksplorasi sensorik, dan rasa ingin tahu.',
    subheadline:
      'Mengaji ceria, kolase kreatif, makan sehat non-MSG, mandi sore air hangat, serta laporan harian digital.',
    imageAlt: 'Anak-anak bermain kolase daun dan mendengarkan cerita bersama guru ramah di Watermelon Islamic Daycare',
  },
  {
    id: 'slide-ketenangan-orangtua',
    imageKey: 'hero-daycare',
    eyebrow: 'SUPPORT SYSTEM ORANG TUA BEKERJA · DAHLIA LOKA & GARDENIA LOKA',
    headline: 'Ayah & Bunda bekerja dengan tenang, si kecil terpantau aman sepanjang hari.',
    subheadline:
      'Tersedia akses CCTV, manajemen ASIP rapi di Unit WMD-1 (Baby), serta Rapor Tumbuh Kembang KKA bersama Posyandu.',
    imageAlt: 'Suasana pagi yang tenang, bersih, dan penuh kehangatan di Watermelon Islamic Daycare Graha Raya',
  },
];

export const welcomeStory: WelcomeStoryContent = {
  leadStatement:
    'Lebih dari sekadar taman penitipan anak — kami adalah rumah kedua yang aman, tenang, dan Islami agar setiap anak tumbuh percaya diri dan Ayah Bunda bekerja tanpa rasa cemas.',
  paragraphs: [
    'Setiap hari di Watermelon Islamic Daycare mengalir seperti cerita hangat yang tidak terburu-buru. Dari sambutan salam di pagi hari, penanganan ASIP dan hidangan segar bebas MSG, kegiatan mengaji ceria serta craft sensorik, hingga mandi sore air hangat sebelum kembali ke pelukan keluarga.',
    'Berlokasi di kawasan perumahan asri Graha Raya (Unit 1 Dahlia Loka & Unit 2 Gardenia Loka) dengan jam layanan pukul 07.00 – 19.00 WIB, kami memegang semangat "Hommy, Friendly, and Care!" sekaligus aktif dalam binaan Program TAMASYA dan DP3AP2KB Kota Tangerang Selatan.',
  ],
  reelsTitle: 'Intip Keseharian Anak di Reels',
  reelsSubtitle: 'Lihat suasana bermain, mengaji ceria, craft & rutinitas asli di @watermelon_islamic_daycare',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
  reelsCtaLabel: 'Tonton Reels Suasana',
  highlightTags: ['Unit WMD-1 (Baby)', 'Disinfektan Rutin', 'Rapor KKA Posyandu'],
};

export const careStandards: CareStandardItem[] = [
  {
    id: 'pro-asi-gizi',
    iconName: 'milk',
    title: 'Pro-ASI & Nutrisi Sehat',
    editorialTag: 'PRO-ASI & NUTRISI',
    cardSummary:
      'Manajemen ASIP berlabel FIFO anti bingung puting, MPASI sesuai tekstur, dan makan segar halal tanpa MSG berlebih.',
    imageKey: 'timeline-nutrisi',
    imageAlt: 'Penyajian hidangan bergizi halal dan dukungan Pro-ASI di Watermelon Islamic Daycare',
    sheetTitle: 'SOP Pro-ASI, MPASI & Nutrisi Harian',
    sheetIntro:
      'Kami mendukung penuh ibu menyusui lewat penyimpanan ASIP berlabel rapi serta penyajian hidangan segar halal bergizi seimbang dengan pembiasaan doa dan adab makan.',
    sopHighlights: [
      {
        label: 'Penyimpanan & Pelabelan ASIP (FIFO)',
        detail:
          'Setiap botol/kantong ASIP diterima dalam cooler bag, dicek label nama, tanggal, dan jam perah, lalu disimpan di chiller/freezer khusus ASIP dengan urutan konsumsi yang jelas.',
      },
      {
        label: 'Penghangatan Terkontrol & Anti Bingung Puting',
        detail:
          'ASIP dicairkan bertahap dan dihangatkan menggunakan bottle warmer maksimal 40°C tanpa microwave, diberikan via cup feeder, sendok, atau dot sesuai kebiasaan di rumah.',
      },
      {
        label: 'Makan Segar Halal Tanpa MSG Berlebih',
        detail:
          'Makan utama dan camilan buah disiapkan segar setiap hari tanpa tambahan MSG maupun gula-garam berlebih (khusus MPASI bayi), diiringi pembiasaan cuci tangan dan doa sebelum makan.',
      },
      {
        label: 'Penyesuaian Tekstur MPASI & Catatan Alergi',
        detail:
          'Tahapan tekstur MPASI serta daftar pantangan alergi dicatat sejak awal pendaftaran dan diverifikasi ulang tim dapur sebelum setiap sesi makan.',
      },
    ],
    sampleBox: {
      title: 'Contoh Menu 3 Hari & Protokol ASIP',
      items: [
        'Senin: Sup bola daging wortel-bayam, nasi lembut, camilan buah segar & puding susu lembut',
        'Selasa: Nasi tim ikan salmon brokoli, tahu kukus, camilan pisang panggang & buah pir',
        'Rabu: Soto ayam kampung bening, perkedel kentang panggang, camilan alpukat & jeruk manis',
        'Protokol ASIP: Wajib label nama, tanggal & jam perah; sisa ASIP yang sudah dihangatkan tidak digunakan ulang demi keamanan bayi',
      ],
    },
  },
  {
    id: 'keamanan-cctv',
    iconName: 'shield-check',
    title: 'Keamanan CCTV & Binaan Resmi',
    editorialTag: 'KEAMANAN & CCTV',
    cardSummary:
      'Akses pantau CCTV orang tua selama jam kerja, kontrol penjemputan ketat, serta binaan TAMASYA & DP3AP2KB Tangsel.',
    imageKey: 'hero-daycare',
    imageAlt: 'Lingkungan ramah anak aman dengan pantauan CCTV di Watermelon Islamic Daycare Graha Raya',
    sheetTitle: 'Keamanan CCTV & Kredibilitas Lembaga',
    sheetIntro:
      'Lingkungan perumahan Graha Raya yang tenang dipadukan dengan fasilitas pantau CCTV dan pendampingan resmi dari instansi pendidikan serta perlindungan anak.',
    sopHighlights: [
      {
        label: 'Akses Pantau CCTV Orang Tua',
        detail:
          'Orang tua mendapatkan fasilitas pemantauan CCTV di area aktivitas anak selama jam operasional Senin–Jumat pukul 07.00 – 19.00 WIB.',
      },
      {
        label: 'Program TAMASYA & DP3AP2KB Tangsel',
        detail:
          'Aktif dalam program Taman Asuh Sayang Anak (TAMASYA) Kemendukbangga/BKKBN Provinsi Banten dan menerima monitoring pembinaan resmi DP3AP2KB Kota Tangerang Selatan.',
      },
      {
        label: 'Kunjungan Riset Ditjen PAUD Kemendikdasmen',
        detail:
          'Menjadi lokasi kunjungan lapangan Ditjen PAUD Kemendikdasmen dalam rangka penyusunan panduan penyelenggaraan Taman Penitipan Anak/Daycare.',
      },
      {
        label: 'Verifikasi Penjemputan & Gerbang Terkontrol',
        detail:
          'Pintu gerbang terkunci rapi selama kegiatan berlangsung; penjemputan yang diwakilkan wajib konfirmasi tertulis dan identitas penjemput dari orang tua terdaftar.',
      },
    ],
    sampleBox: {
      title: 'Protokol Keamanan & Kunjungan Lokasi',
      items: [
        'Kunjungan survey calon orang tua dijadwalkan via janji temu WhatsApp agar aktivitas dan waktu tidur anak tetap kondusif',
        'Penjemputan yang diwakilkan wajib menginformasikan nama lengkap dan identitas penjemput kepada admin resmi',
        'Dua unit nyaman di klaster tenang Graha Raya: Dahlia Loka Blok RB 3 No. 4 dan Gardenia Loka No. 2 Blok E4C',
      ],
    },
  },
  {
    id: 'pengasuh-terlatih',
    iconName: 'heart-handshake',
    title: 'Pendamping Islami & Adab Lembut',
    editorialTag: 'PENDAMPING ISLAMI',
    cardSummary:
      'Pengasuhan "Hommy, Friendly & Care!" tanpa paksaan, unit khusus bayi WMD-1, dan pembiasaan doa-mengaji ceria.',
    imageKey: 'tim-pengasuh-1',
    imageAlt: 'Pendamping ramah dan hangat mendampingi anak dengan penuh kesabaran di Watermelon Islamic Daycare',
    sheetTitle: 'Tim Pengasuh, Bimbingan Teknis & Pembiasaan Adab',
    sheetIntro:
      'Ketenangan orang tua bertumpu pada siapa yang menemani anak setiap hari. Tim kami mendampingi dengan kesabaran, adab lembut, dan pengembangan kompetensi rutin.',
    sopHighlights: [
      {
        label: 'Nilai Islami Menyenangkan Tanpa Paksaan',
        detail:
          'Pembiasaan salam, doa harian, adab makan dan berteman, pengenalan huruf hijaiyah, kisah teladan Nabi, dan mengaji ceria dikenalkan secara natural lewat bermain.',
      },
      {
        label: 'Unit Terpisah WMD-1 (Baby) & Adaptasi Bertahap',
        detail:
          'Area bayi WMD-1 dipisah dari kelas balita agar ritme menyusu dan tidur bayi tetap tenang, disertai masa adaptasi bertahap tanpa terburu-buru bagi anak baru.',
      },
      {
        label: 'Bimbingan Teknis & Kesiapsiagaan P3K Dasar',
        detail:
          'Tim pengasuh rutin mengikuti bimbingan teknis pengasuhan ramah anak, evaluasi tumbuh kembang KKA, serta kesiapsiagaan pertolongan pertama dasar.',
      },
      {
        label: 'Kemitraan Hangat Bersama Keluarga',
        detail:
          'Komunikasi harian yang terbuka diperkuat oleh agenda kebersamaan keluarga seperti Family Gathering dan buka bersama Ramadhan.',
      },
    ],
    sampleBox: {
      title: 'Pembiasaan Harian di Watermelon',
      items: [
        'Salam pagi, doa sehari-hari, dan sopan santun terhadap orang tua, guru, dan teman sebaya',
        'Mengaji ceria, mengenal huruf hijaiyah, dan storytelling kisah Nabi sesuai rentang usia',
        'Latihan kemandirian lembut: cuci tangan, makan rapi, serta membereskan mainan setelah dipakai',
      ],
    },
  },
  {
    id: 'kesehatan-kebersihan',
    iconName: 'sparkles',
    title: 'Sehat, Higienis & Rapor KKA',
    editorialTag: 'SEHAT & HIGIENIS',
    cardSummary:
      'Disinfektan rutin, mandi sore air hangat, perlengkapan pribadi masing-masing, pemantauan Posyandu KKA & SOP demam.',
    imageKey: 'ruang-tidur',
    imageAlt: 'Ruang istirahat higienis ber-AC yang rutin didisinfektan di Watermelon Islamic Daycare',
    sheetTitle: 'SOP Disinfektan, Mandi Air Hangat, KKA & Anak Demam',
    sheetIntro:
      'Kesehatan fisik anak dijaga lewat higienitas harian yang konsisten, perlengkapan pribadi tidak tercampur, dan skrining tumbuh kembang berkala.',
    sopHighlights: [
      {
        label: 'Disinfektan Rutin & Perlengkapan Pribadi Terpisah',
        detail:
          'Area main, matras tidur, dan mainan dibersihkan serta didisinfektan secara berkala dengan cairan ramah anak; sprei, handuk, dan alat makan pribadi terpisah per anak.',
      },
      {
        label: 'Mandi Air Hangat & Skrining Kondisi Pagi',
        detail:
          'Pengecekan suhu tubuh dilakukan setiap kedatangan pagi, dan anak dimandikan air hangat di sore hari agar pulang dalam kondisi bersih, wangi, dan nyaman.',
      },
      {
        label: 'Pemantauan KKA & Posyandu RW 11 Paku Jaya',
        detail:
          'Bekerja sama dengan Kader Posyandu Matahari RW 11 Paku Jaya untuk penimbangan BB/TB, evaluasi Kartu Kembang Anak (KKA), dan Rapor Tumbuh Kembang berkala.',
      },
      {
        label: 'SOP Penanganan Anak Demam / Kurang Sehat',
        detail:
          'Bila suhu anak >= 37,8°C atau tampak lemas, anak segera didampingi di ruang istirahat terpisah, dikompres hangat, dipantau tiap 30 menit, dan orang tua dihubungi tanpa pemberian obat sebelum izin tertulis.',
      },
    ],
    sampleBox: {
      title: 'Ringkasan Protokol Kebersihan & Kesehatan',
      items: [
        'Harian: cek suhu kedatangan pagi, cuci tangan rutin, pembersihan ruang & mainan, serta mandi sore air hangat',
        'Berkala: penyemprotan disinfektan ramah anak, penimbangan BB/TB, dan penerbitan Rapor KKA Tamasya',
        'SOP Demam: anak istirahat di rumah hingga 24 jam bebas demam tanpa obat demi pemulihan optimal dan keamanan teman lain',
      ],
    },
  },
];

export const dailyTimelineSteps: DailyTimelineStep[] = [
  {
    id: 'sambut',
    timeLabel: '07.00 – 08.30',
    shortTitle: 'Sambut Pagi',
    headline: 'Disambut hangat dengan salam, cek suhu & serah terima tenang',
    narrative:
      'Setiap pagi dimulai dengan pelukan hangat dan salam lembut agar transisi berpisah dengan Ayah atau Bunda terasa tenang. Pengasuh mencatat kondisi tidur malam, jadwal ASIP, serta pesan khusus dari orang tua.',
    practicalPoints: [
      'Pengecekan suhu tubuh, cuci tangan, dan pembiasaan doa pagi ceria',
      'Serah terima cooler bag ASIP berlabel nama dan tas perlengkapan pribadi',
    ],
    imageKey: 'timeline-sambut',
    imageAlt: 'Penyambutan pagi ramah anak dan pengecekan suhu di Watermelon Islamic Daycare',
  },
  {
    id: 'stimulasi',
    timeLabel: '09.00 – 11.00',
    shortTitle: 'Mengaji & Main',
    headline: 'Mengaji ceria, eksplorasi sensorik, craft & playground',
    narrative:
      'Anak-anak bereksplorasi sesuai minat dan tahap usia tanpa paksaan — mulai dari mengenal huruf hijaiyah, kisah teladan Nabi, kolase motorik halus, hingga bermain aktif di playground.',
    practicalPoints: [
      'Stimulasi motorik halus-kasar, craft kreatif, dan storytelling interaktif',
      'Camilan buah segar atau susu/ASIP di sela aktivitas pagi',
    ],
    imageKey: 'hero-slide-2',
    imageAlt: 'Kegiatan mengaji ceria, kolase sensorik, dan bermain bersama di Watermelon Islamic Daycare',
  },
  {
    id: 'nutrisi',
    timeLabel: '11.30 – 12.30',
    shortTitle: 'Nutrisi Sehat',
    headline: 'Makan siang segar non-MSG dan pembiasaan adab makan',
    narrative:
      'Usai mencuci tangan dan membaca doa bersama, si kecil menyantap makan siang halal yang dimasak segar sesuai tahapan tekstur MPASI maupun menu balita tanpa tambahan MSG.',
    practicalPoints: [
      'Penghangatan ASIP suhu terkontrol 40°C & pencatatan porsi makan anak',
      'Pembiasaan adab makan duduk tenang, mandiri, dan menghargai makanan',
    ],
    imageKey: 'timeline-nutrisi',
    imageAlt: 'Suasana makan siang bergizi dan pembiasaan doa di Watermelon Islamic Daycare',
  },
  {
    id: 'mandi-tidur',
    timeLabel: '13.00 – 16.00',
    shortTitle: 'Tidur & Mandi',
    headline: 'Tidur siang lelap di ruang tenang, lalu mandi sore air hangat',
    narrative:
      'Si kecil beristirahat siang di ruang ber-AC yang bersih dan rutin didisinfektan, dengan area khusus bagi bayi di Unit WMD-1. Sore hari anak dimandikan air hangat agar pulang segar kembali.',
    practicalPoints: [
      'Ruang istirahat bayi & balita terpisah dengan perlengkapan tidur pribadi',
      'Mandi sore air hangat, ganti baju bersih, dan camilan sore sebelum pulang',
    ],
    imageKey: 'timeline-tidur',
    imageAlt: 'Ruang istirahat siang yang tenang dan bersih di Watermelon Islamic Daycare',
  },
  {
    id: 'laporan',
    timeLabel: '16.30 – 19.00',
    shortTitle: 'Laporan & Pulang',
    headline: 'Laporan harian digital & pemantauan Rapor KKA untuk Bunda',
    narrative:
      'Menjelang penjemputan hingga pukul 19.00 WIB, orang tua menerima ringkasan makan, ASIP, durasi tidur, dan kegiatan harian si kecil — lengkap dengan catatan hangat pengasuh.',
    practicalPoints: [
      'Catatan digital harian: suhu, porsi makan/ASIP, durasi tidur & aktivitas',
      'Rapor Tumbuh Kembang KKA berkala bersama Kader Posyandu RW 11 Paku Jaya',
    ],
    imageKey: 'ruang-main',
    imageAlt: 'Anak bermain tenang menunggu penjemputan sore bersama pengasuh Watermelon Islamic Daycare',
  },
];

export const dailyReportPreview: DailyReportPreview = {
  childLabel: 'Aisyah · 18 Bulan · Kelas Toddler',
  dateLabel: 'Contoh Laporan Harian Digital',
  moodLabel: 'Ceria & Tenang',
  entries: [
    {
      time: '07.40',
      activity: 'Salam pagi, cek suhu & serah terima',
      statusTag: '36,5°C',
    },
    {
      time: '09.45',
      activity: 'Mengaji ceria, doa & kolase daun',
      statusTag: 'Antusias',
    },
    {
      time: '11.40',
      activity: 'Nasi tim salmon brokoli & buah pir',
      statusTag: 'Lahap 100%',
    },
    {
      time: '13.15',
      activity: 'Tidur siang di ruang ber-AC tenang',
      statusTag: '1j 45m',
    },
    {
      time: '15.30',
      activity: 'Mandi sore air hangat & ganti baju bersih',
      statusTag: 'Segar',
    },
  ],
  caregiverNote:
    'Alhamdulillah hari ini Aisyah ceria sekali saat menirukan doa sebelum makan, fokus menempel kolase motorik halus, makan siang habis tanpa sisa, dan tidur siang nyenyak.',
  caregiverSignature: 'Tim Pengasuh Watermelon',
  kkaFootnote:
    'Plus evaluasi BB/TB & Rapor Tumbuh Kembang KKA (Program TAMASYA) berkala — "Jejak Cinta Si Kecil untuk Bunda".',
};

export const agePrograms: AgeProgram[] = [
  {
    id: 'bayi',
    tabLabel: 'Kelas Bayi',
    roomTitle: 'Unit Bayi · WMD-1 (Baby)',
    ageBadge: '3 – 12 Bulan',
    // OWNER_TODO: isi angka rasio spesifik (mis. 1:2) bila ingin ditampilkan numerik
    caregiverRatio: 'Unit WMD-1 Terpisah · Pendamping Khusus Bayi',
    shortPhilosophy:
      'Pengasuhan penuh kelembutan di unit khusus bayi yang mengikuti ritme menyusu, tidur, dan rasa aman pribadi setiap bayi.',
    imageKey: 'ruang-tidur',
    imageAlt: 'Unit bayi WMD-1 dan ruang tidur tenang di Watermelon Islamic Daycare',
    focusPoints: [
      'Penyimpanan ASIP berlabel FIFO, penghangatan suhu 40°C & pemberian anti bingung puting',
      'Pendampingan tekstur MPASI sesuai catatan orang tua serta tummy time & stimulasi sensorik',
      'Ruang istirahat khusus bayi ber-AC terpisah dari kelas balita agar tidur lebih lelap',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Adaptasi'],
    dailyInclusions: ['Manajemen ASIP & MPASI', 'Mandi Air Hangat', 'Laporan Harian & KKA', 'CCTV'],
    dailyRhythm: [
      { time: '07.30', label: 'Sambut & Cek Suhu', detail: 'Serah terima ASIP berlabel, sapaan hangat & adaptasi pagi' },
      { time: '09.00', label: 'Tummy Time & Sensorik', detail: 'Stimulasi motorik lembut, murattal tenang & tidur pagi' },
      { time: '11.30', label: 'MPASI & ASIP Hangat', detail: 'Makan sesuai tahapan tekstur tanpa gula-garam-MSG berlebih' },
      { time: '13.30', label: 'Tidur Siang Lelap', detail: 'Istirahat di Unit WMD-1 tenang yang rutin didisinfektan' },
      { time: '15.30', label: 'Mandi Hangat & Laporan', detail: 'Mandi sore air hangat, catatan ASIP/tidur & siap pulang' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Bayi',
  },
  {
    id: 'toddler',
    tabLabel: 'Kelas Toddler',
    roomTitle: 'Ruang Eksplorasi · Toddler',
    ageBadge: '1 – 3 Tahun',
    caregiverRatio: 'Kelompok Kecil Terpantau',
    shortPhilosophy:
      'Ruang aman bagi langkah-langkah pertama kemandirian, kosakata, pembiasaan salam-doa pendek, dan eksplorasi motorik.',
    imageKey: 'ruang-main',
    imageAlt: 'Area bermain sensorik dan playground kelas Toddler Watermelon Islamic Daycare',
    focusPoints: [
      'Aktivitas craft sensorik (kolase, melukis jari), bermain playground & motorik halus-kasar',
      'Pembiasaan salam, doa sebelum makan, cuci tangan mandiri & interaksi hangat dengan teman',
      'Pemantauan berat/tinggi badan & Rapor KKA (Program TAMASYA) berkala bersama Posyandu',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Adaptasi'],
    dailyInclusions: ['Makan & Camilan Buah', 'Mandi Sore Hangat', 'Laporan Harian & KKA', 'CCTV'],
    dailyRhythm: [
      { time: '07.30', label: 'Salam & Main Bebas', detail: 'Penyambutan hangat, cek suhu & pembiasaan doa pagi' },
      { time: '09.30', label: 'Craft & Playground', detail: 'Sensory play, kolase motorik halus & bermain aktif aman' },
      { time: '11.30', label: 'Makan Siang & Adab', detail: 'Menu segar non-MSG, belajar makan rapi & camilan buah' },
      { time: '13.15', label: 'Tidur Siang Tenang', detail: 'Istirahat siang di ruang ber-AC dengan sprei pribadi anak' },
      { time: '15.30', label: 'Mandi Sore & Laporan', detail: 'Mandi air hangat, cerita ringan & laporan harian digital' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Toddler',
  },
  {
    id: 'preschool',
    tabLabel: 'Kelas Preschool',
    roomTitle: 'Ruang Tumbuh · Preschool',
    ageBadge: '3 – 6 Tahun',
    caregiverRatio: 'Kelompok Belajar Terarah',
    shortPhilosophy:
      'Menumbuhkan karakter Islami, rasa percaya diri, empati, dan kesiapan sekolah dasar lewat bermain kreatif tanpa paksaan.',
    imageKey: 'ruang-makan',
    imageAlt: 'Ruang belajar dan pembiasaan adab kelas Preschool Watermelon Islamic Daycare',
    focusPoints: [
      'Mengaji ceria, mengenal huruf hijaiyah, kisah teladan Nabi & praktik ibadah harian ringan',
      'Storytelling, proyek kreativitas & permainan kelompok melatih komunikasi dan empati',
      'Kemandirian harian: merapikan mainan, adab makan bersama & kesiapan mental masuk SD',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Adaptasi'],
    dailyInclusions: ['Makan & Camilan Buah', 'Mengaji & Adab Harian', 'Mandi Sore & Laporan', 'CCTV'],
    dailyRhythm: [
      { time: '07.30', label: 'Salam & Doa Pagi', detail: 'Berbagi cerita pagi, murajaah doa pendek & ice breaking' },
      { time: '09.15', label: 'Mengaji & Proyek Kreatif', detail: 'Pengenalan hijaiyah, craft tematik & pra-literasi ceria' },
      { time: '11.30', label: 'Makan & Praktik Ibadah', detail: 'Pembiasaan adab makan bersama & pengenalan wudhu/shalat' },
      { time: '13.15', label: 'Istirahat & Tenang', detail: 'Tidur siang atau quiet reading time yang menenangkan' },
      { time: '15.30', label: 'Storytelling & Mandi', detail: 'Kisah teladan Nabi, mandi sore air hangat & laporan harian' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Preschool',
  },
];

export const ageOptionsSlim: AgeOptionSlim[] = agePrograms.map(
  ({ id, tabLabel, ageBadge }) => ({ id, tabLabel, ageBadge })
);

export const aboutPageContent: AboutPageContent = {
  heroEyebrow: 'TENTANG WATERMELON ISLAMIC DAYCARE',
  heroTitle: 'Rumah kedua yang tenang, amanah, dan penuh kasih sayang di Graha Raya.',
  heroSubtitle:
    'Hadir dengan semangat "Hommy, Friendly, and Care!" untuk mendampingi tumbuh kembang anak usia 3 bulan hingga 6 tahun sekaligus menjadi support system tenang bagi orang tua bekerja.',
  storyTitle: 'Selayang Pandang & Awal Perjalanan Kami',
  storyParagraphs: [
    'Watermelon Islamic Daycare lahir dari kepedulian nyata terhadap orang tua bekerja yang menginginkan tempat penitipan anak berskala rumah — bukan sekadar ruangan penitipan yang kaku, melainkan rumah kedua yang hangat, bersih, dan menanamkan adab Islami sejak dini dengan cara yang gembira.',
    'Berlokasi di lingkungan perumahan asri Graha Raya (Unit 1 Dahlia Loka & Unit 2 Gardenia Loka, Serpong Utara, Tangerang Selatan), kami merancang setiap ruangan agar ramah anak, terang cahaya alami, dan terpisah antara Unit Khusus Bayi (WMD-1) dengan ruang aktivitas balita.',
    'Sebagai layanan pengasuhan yang dekat dengan keluarga, kami terus bertumbuh bersama masukan Ayah & Bunda serta aktif dalam pembinaan resmi Program TAMASYA Kemendukbangga/BKKBN Banten, DP3AP2KB Kota Tangerang Selatan, dan Kader Posyandu RW 11 Paku Jaya.',
  ],
  visionTitle: 'Visi Kami',
  visionText:
    'Menjadi rumah kedua pilihan utama keluarga Muslim di Tangerang Selatan yang menghadirkan pengasuhan ramah anak, amanah, higienis, dan penuh cinta kasih.',
  missionTitle: 'Misi Pengasuhan',
  missionPoints: [
    'Menyediakan lingkungan berskala rumah yang aman, bersih, rutin didisinfektan, dan terpantau CCTV selama jam kerja (07.00 – 19.00 WIB).',
    'Mendukung penuh ibu menyusui melalui pengelolaan ASIP berlabel FIFO serta penyajian makanan segar halal tanpa MSG berlebih.',
    'Menanamkan pembiasaan doa harian, mengaji ceria, dan adab mulia tanpa paksaan melalui bermain kreatif sesuai tahap usia.',
    'Membangun kemitraan transparan bersama orang tua melalui laporan harian digital dan Rapor Tumbuh Kembang KKA berkala.',
  ],
  approachTitle: 'Pendekatan Tanpa Terburu-Buru (Unhurried & Ramah Anak)',
  approachParagraphs: [
    'Di tengah ritme kota yang serba cepat, kami meyakini bahwa masa usia dini membutuhkan ruang tumbuh yang tenang dan tidak terburu-buru. Setiap anak memiliki kecepatan adaptasi, kebiasaan makan, dan minat eksplorasi yang unik — dan tugas kami adalah mendampingi dengan sabar.',
    'Pembelajaran berjalan lewat bermain bermakna: mengaji ceria, kolase sensorik, storytelling kisah teladan Nabi, hingga bermain playground. Setiap perkembangan dicatat secara hangat agar Ayah & Bunda tetap terhubung dengan momen kecil buah hati setiap harinya.',
  ],
  teamTitle: 'Tim Pengasuh & Pendamping Kami',
  teamIntro:
    'Kami memahami betapa besarnya keputusan orang tua saat menitipkan buah hati. Karena itu, aset terpenting Watermelon Islamic Daycare adalah tim pengasuh dan guru yang hangat, sabar, dan terus dibekali pelatihan rutin.',
  teamChecksTitle: 'Standar Pembinaan & Kesiapsiagaan Tim',
  teamChecks: [
    'Mengikuti bimbingan teknis pengasuhan ramah anak & pembinaan berkala bersama instansi terkait.',
    'Terlatih dalam manajemen penyimpanan & penghangatan ASIP (anti bingung puting) serta tahapan tekstur MPASI.',
    'Siaga terhadap pertolongan pertama dasar, skrining suhu pagi, dan SOP penanganan anak kurang sehat.',
    'Menjalin komunikasi harian yang terbuka dan empatik bersama Ayah & Bunda melalui laporan harian serta kegiatan keluarga.',
  ],
  teamProfiles: [
    {
      id: 'tim-wmd1',
      name: 'Tim Pengasuh Unit WMD-1 (Baby)',
      role: 'Pendamping Khusus Bayi Usia 3 – 12 Bulan',
      badge: 'Pro-ASI & Bimbingan Teknis',
      summary:
        'Mendampingi rutinitas menyusu ASIP, tahapan MPASI, tummy time, tidur siang tenang, dan mandi sore air hangat di ruang khusus bayi yang terpisah.',
      imageKey: 'tim-pengasuh-1',
      imageAlt: 'Tim pengasuh unit bayi WMD-1 Watermelon Islamic Daycare',
    },
    {
      id: 'tim-kka',
      name: 'Tim Guru & Pendamping Tumbuh Kembang',
      role: 'Kelas Toddler & Preschool (1 – 6 Tahun)',
      badge: 'Program TAMASYA & KKA',
      summary:
        'Memandu mengaji ceria, pembiasaan adab & doa harian, proyek craft kreatif, storytelling, serta pencatatan Rapor Tumbuh Kembang KKA bersama Posyandu.',
      imageKey: 'tim-pengasuh-2',
      imageAlt: 'Tim guru dan pendamping tumbuh kembang Watermelon Islamic Daycare',
    },
  ],
};

export const enrichmentActivities: EnrichmentActivity[] = [
  {
    id: 'mengaji-doa',
    title: 'Mengaji Ceria & Doa Harian',
    description: 'Pengenalan huruf hijaiyah, doa sebelum-sesudah aktivitas, dan adab Islami lembut tanpa paksaan.',
    iconName: 'book-open',
  },
  {
    id: 'craft-sensorik',
    title: 'Sensory Play & Craft Kreatif',
    description: 'Kolase, meronce, melukis bahan alami, dan eksplorasi tekstur untuk mengasah motorik halus & fokus.',
    iconName: 'palette',
  },
  {
    id: 'playground-motorik',
    title: 'Playground & Motorik Kasar',
    description: 'Permainan gerak aktif dan keseimbangan di area aman untuk mendukung kekuatan fisik serta keberanian.',
    iconName: 'sun',
  },
  {
    id: 'storytelling-nabi',
    title: 'Storytelling & Kisah Teladan',
    description: 'Membaca buku bergambar dan kisah teladan Nabi untuk memperkaya kosakata, imajinasi, dan empati.',
    iconName: 'heart',
  },
  {
    id: 'rapor-kka',
    title: 'Pemantauan KKA & Posyandu',
    description: 'Penimbangan BB/TB dan evaluasi Kartu Kembang Anak berkala bersama Kader Posyandu RW 11 Paku Jaya.',
    iconName: 'stethoscope',
  },
  {
    id: 'kemandirian-adab',
    title: 'Kemandirian & Kebersamaan',
    description: 'Latihan cuci tangan, merapikan mainan, berbagi bersama teman, serta agenda Family Gathering hangat.',
    iconName: 'sparkles',
  },
];

export const founderNote: FounderNote = {
  eyebrow: 'FILOSOFI KAMI',
  quote:
    'Anak bukan sekadar dititipkan, melainkan ditemani tumbuh dalam rumah kedua yang aman, penuh adab lembut, dan hati gembira.',
  // OWNER_TODO: ganti dengan nama resmi Founder dari Highlight "Profil Founder" IG
  authorName: 'Founder & Pengelola',
  authorRole: 'Watermelon Islamic Daycare · Graha Raya',
  reelsLabel: 'Tonton Reels Suasana Harian',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
};

export const coreValues: CoreValueItem[] = [
  {
    keyword: 'Hommy',
    subtitle: 'Serasa Rumah Sendiri',
    description: 'Tata ruang hangat berskala rumah di klaster tenang Graha Raya — jauh dari kesan gedung kaku.',
  },
  {
    keyword: 'Friendly',
    subtitle: 'Ramah Anak & Orang Tua',
    description: 'Komunikasi terbuka, adaptasi tanpa buru-buru, dan relasi personal bersama setiap keluarga.',
  },
  {
    keyword: 'Care',
    subtitle: 'Amanah & Terpantau',
    description: 'Protokol ASIP, makan sehat non-MSG, mandi air hangat, CCTV, serta laporan harian yang jelas.',
  },
  {
    keyword: 'Islami',
    subtitle: 'Adab Lembut Tanpa Paksaan',
    description: 'Menanamkan cinta doa, salam, mengaji ceria, dan akhlak mulia lewat keteladanan sehari-hari.',
  },
];

export const mosaicGalleryItems: MosaicGalleryItem[] = [
  {
    id: 'mosaic-1',
    title: 'Unit Bayi WMD-1',
    categoryLabel: 'Ruang Istirahat',
    caption: 'Ruang tidur tenang & terpisah khusus bayi ber-AC.',
    badge: 'Unit WMD-1 (Baby)',
    imageKey: 'ruang-tidur',
    imageAlt: 'Unit bayi WMD-1 dan ruang tidur tenang di Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-2',
    title: 'Area Playground & Motorik',
    categoryLabel: 'Area Bermain',
    caption: 'Ruang gerak aman yang rutin didisinfektan.',
    badge: 'Disinfektan Rutin',
    imageKey: 'ruang-main',
    imageAlt: 'Area playground dan bermain sensorik Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-3',
    title: 'Area Nutrisi & Adab Makan',
    categoryLabel: 'Zona Pro-ASI',
    caption: 'Makan sehat bersama diiringi doa harian.',
    badge: 'Pro-ASI & Halal',
    imageKey: 'ruang-makan',
    imageAlt: 'Area makan dan nutrisi sehat di Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-4',
    title: 'Tim Pengasuh Unit WMD-1',
    categoryLabel: 'Pendamping Bayi',
    caption: 'Pendamping sabar untuk ASIP, MPASI & mandi sore.',
    badge: 'Bimbingan Teknis',
    imageKey: 'tim-pengasuh-1',
    imageAlt: 'Tim pengasuh unit bayi WMD-1 Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-5',
    title: 'Tim Guru & Pendamping KKA',
    categoryLabel: 'Stimulasi Islami',
    caption: 'Memandu mengaji ceria & Rapor KKA Posyandu.',
    badge: 'Program TAMASYA',
    imageKey: 'tim-pengasuh-2',
    imageAlt: 'Tim guru dan pendamping tumbuh kembang Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-6',
    title: 'Penyambutan Pagi Hangat',
    categoryLabel: '07.00 – 08.30 WIB',
    caption: 'Salam ramah, cek suhu & serah terima tenang.',
    badge: 'Cek Suhu Pagi',
    imageKey: 'timeline-sambut',
    imageAlt: 'Penyambutan pagi ramah anak di Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-7',
    title: 'Craft & Eksplorasi Alami',
    categoryLabel: 'Kreativitas',
    caption: 'Kolase, bercerita & proyek motorik halus.',
    badge: 'Belajar Bermain',
    imageKey: 'hero-slide-2',
    imageAlt: 'Kegiatan craft kreatif dan bercerita di Watermelon Islamic Daycare',
  },
  {
    id: 'mosaic-8',
    title: 'Suasana Tenang Berskala Rumah',
    categoryLabel: 'Graha Raya',
    caption: 'Dua unit nyaman: Dahlia Loka & Gardenia Loka.',
    badge: 'Hommy & Care',
    imageKey: 'hero-slide-1',
    imageAlt: 'Suasana bermain hangat berskala rumah di Watermelon Islamic Daycare Graha Raya',
  },
];

// OWNER_TODO: Ganti 6 kutipan berikut dengan kutipan verbatim dari Highlight "Testimonial" IG @watermelon_islamic_daycare
export const parentTestimonials: ParentTestimonial[] = [
  {
    id: 'testi-1',
    quote:
      'Suasananya benar-benar hommy dan bikin hati tenang. Sepulang dari daycare anak makin lancar doa sebelum makan dan selalu cerita serunya mengaji bersama teman-temannya.',
    parentName: 'Bunda di Graha Raya',
    childContext: 'Kelas Toddler · Unit Dahlia Loka',
  },
  {
    id: 'testi-2',
    quote:
      'Sangat terbantu jam operasionalnya sampai pukul 19.00 WIB dan ada pantauan CCTV. Penanganan ASIP di Unit WMD-1 juga sangat rapi, teliti, dan komunikatif dengan kami.',
    parentName: 'Ibu Pekerja, Serpong Utara',
    childContext: 'Unit WMD-1 (Baby) · Orang Tua Aktif',
  },
  {
    id: 'testi-3',
    quote:
      'Suka sekali dengan Rapor Tumbuh Kembang KKA dan kegiatan Posyandu rutinnya. Sebagai orang tua bekerja, kami jadi paham perkembangan motorik dan berat badan anak secara terukur.',
    parentName: 'Ayah & Bunda, Paku Jaya',
    childContext: 'Kelas Toddler · Program TAMASYA',
  },
  {
    id: 'testi-4',
    quote:
      'Kegiatan craft dan playground-nya variatif jadi anak tidak pernah bosan. Pengasuhnya ramah, sabar, dan pembiasaan adab sopan santunnya benar-benar terasa nyata di rumah.',
    parentName: 'Bunda di Bintaro – Graha Raya',
    childContext: 'Kelas Preschool · Orang Tua Aktif',
  },
  {
    id: 'testi-5',
    quote:
      'Pulang kerja tinggal peluk anak dalam kondisi sudah mandi air hangat, wangi, dan kenyang makan sehat. Laporan harian sore hari selalu bikin lega di tengah sibuknya kantor.',
    parentName: 'Orang Tua Pekerja, Alam Sutera',
    childContext: 'Kelas Toddler · Unit Gardenia Loka',
  },
  {
    id: 'testi-6',
    quote:
      'Masa adaptasinya lembut dan tidak terburu-buru. Sekarang setiap pagi anak malah semangat berangkat sambil mengucap salam sendiri begitu sampai di gerbang Watermelon.',
    parentName: 'Ayah & Bunda, Pondok Jagung',
    childContext: 'Kelas Preschool · Orang Tua Aktif',
  },
];

export const officialRecognitions: OfficialRecognitionItem[] = [
  {
    id: 'tamasya',
    title: 'Program TAMASYA',
    institution: 'Kemendukbangga / BKKBN Banten',
    description: 'Taman Asuh Sayang Anak — standar pengasuhan ramah anak & rapor perkembangan berkala.',
  },
  {
    id: 'dp3ap2kb',
    title: 'Binaan DP3AP2KB',
    institution: 'Kota Tangerang Selatan',
    description: 'Menerima monitoring dan pembinaan rutin tata kelola lingkungan ramah anak.',
  },
  {
    id: 'kemendikdasmen',
    title: 'Kunjungan Ditjen PAUD',
    institution: 'Kemendikdasmen RI',
    description: 'Lokasi kunjungan lapangan penyusunan panduan penyelenggaraan Taman Penitipan Anak.',
  },
  {
    id: 'posyandu',
    title: 'Kemitraan Posyandu RW 11',
    institution: 'Posyandu Matahari Paku Jaya',
    description: 'Pemantauan BB/TB, dukungan imunisasi, serta evaluasi Kartu Kembang Anak (KKA).',
  },
];

export const daycareUnitOptions: DaycareUnitOption[] = [
  {
    id: 'dahlia-loka',
    label: 'Unit 1 · Dahlia Loka',
    shortArea: 'Blok RB 3 No. 4',
    messageSuffix: 'di Unit Dahlia Loka',
  },
  {
    id: 'gardenia-loka',
    label: 'Unit 2 · Gardenia Loka',
    shortArea: 'Blok E4C No. 2',
    messageSuffix: 'di Unit Gardenia Loka',
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'sop-demam',
    question: 'Bagaimana SOP jika anak mendadak demam atau kurang sehat saat di daycare?',
    answer:
      'Anak segera didampingi di ruang istirahat terpisah, dikompres hangat, dan suhunya dipantau setiap 30 menit. Tim langsung menghubungi orang tua untuk penjemputan dan tidak memberikan obat apa pun tanpa izin tertulis. Anak dapat kembali bergabung setelah 24 jam bebas demam tanpa obat demi pemulihan si kecil dan keamanan teman lainnya.',
  },
  {
    id: 'jam-operasional-jemput',
    question: 'Jam berapa layanan operasional dan bagaimana bila terjebak macet saat jemput?',
    answer:
      'Jam operasional layanan reguler berlangsung Senin hingga Jumat pukul 07.00 – 19.00 WIB, sangat membantu ritme kerja orang tua area Tangsel, Bintaro, Alam Sutera, hingga Jakarta. Bila terkendala lalu lintas saat menjemput, mohon konfirmasi lebih awal lewat WhatsApp agar tim menyiapkan pendampingan sesuai ketentuan lembur yang berlaku.',
  },
  {
    id: 'asip-perlengkapan',
    question: 'Bagaimana tata cara penitipan ASIP, MPASI & perlengkapan di Unit Bayi WMD-1?',
    answer:
      'ASIP dibawa dalam cooler bag dengan label nama, tanggal, dan jam perah di setiap wadah agar langsung disimpan di chiller/freezer khusus ASIP dengan prinsip FIFO. Penghangatan memakai bottle warmer suhu terkontrol tanpa microwave, dan pemberian dapat menggunakan media sesuai kebiasaan rumah agar tidak bingung puting. Baju ganti, popok, botol, dan perlengkapan mandi pribadi disimpan terpisah per anak.',
  },
  {
    id: 'lokasi-survey',
    question: 'Di mana lokasi kedua unit Graha Raya dan kapan waktu terbaik untuk survey?',
    answer:
      'Watermelon Islamic Daycare memiliki dua unit di kawasan perumahan Graha Raya, Tangerang Selatan: Unit 1 di Jl. Graha Raya Dahlia Loka Blok RB 3 No. 4 (Pondok Jagung Timur) dan Unit 2 di Jl. Gardenia Loka No. 2 Blok E4C. Kunjungan survey dibuka melalui janji temu WhatsApp (hari kerja atau Sabtu sesuai jadwal) agar jam tidur siang dan kegiatan anak tetap nyaman terjaga.',
  },
  {
    id: 'adaptasi-rapor-kka',
    question: 'Apakah tersedia masa adaptasi (penitipan harian) serta bagaimana laporan hariannya?',
    answer:
      'Ya, kami mendampingi proses adaptasi bertahap secara lembut tanpa buru-buru — orang tua juga dapat mengambil opsi penitipan harian sebelum paket bulanan agar si kecil nyaman mengenal pengasuh dan ruangannya. Setiap hari orang tua menerima laporan makan, ASIP, durasi tidur, mandi sore, dan kegiatan anak, dilengkapi pemantauan Rapor KKA berkala bersama Kader Posyandu.',
  },
  {
    id: 'nilai-islami-bahasa',
    question: 'Bagaimana pembiasaan nilai Islami dan bahasa yang digunakan sehari-hari?',
    answer:
      'Nilai Islami ditanamkan secara gembira tanpa paksaan melalui pembiasaan salam, doa sebelum-sesudah aktivitas, adab makan dan berteman, pengenalan huruf hijaiyah, mengaji ceria, serta kisah teladan Nabi. Komunikasi harian menggunakan Bahasa Indonesia yang santun dan hangat sebagai bahasa ibu utama (terutama bagi anak di bawah 2 tahun), diselingi pengenalan kosakata sederhana secara natural.',
  },
  {
    id: 'makan-alergi',
    question: 'Apakah makanan anak dan MPASI sudah disediakan, dan bagaimana jika anak memiliki alergi?',
    answer:
      'Ya, makanan sehat halal dan camilan buah disiapkan segar setiap hari tanpa tambahan MSG maupun gula-garam berlebih (khusus MPASI bayi sesuai tahapan tekstur). Daftar alergi atau pantangan makanan anak wajib dicatat saat pendaftaran agar tim dapur dan pengasuh melakukan verifikasi khusus di setiap sesi makan.',
  },
  {
    id: 'pendaftaran-hari-pertama',
    question: 'Bagaimana alur pendaftaran dan apa yang perlu disiapkan saat hari pertama masuk?',
    answer:
      'Langkah pertama cukup menjadwalkan kunjungan survey ke Unit Dahlia Loka atau Gardenia Loka melalui WhatsApp untuk melihat ruangan serta berdiskusi mengenai kuota dan rincian biaya. Setelah pendaftaran, orang tua menyiapkan tas perlengkapan pribadi berlabel nama (baju ganti, popok, botol minum/ASIP dalam cooler bag, alat mandi, serta catatan kebiasaan tidur/alergi anak).',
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
    label: 'Sabtu (Janji Temu)',
    messagePhrase: 'hari Sabtu dengan janji temu',
  },
  {
    id: 'ask-fee-only',
    label: 'Tanya Brosur & Biaya',
    messagePhrase: '',
  },
];

export const footerContent: FooterContent = {
  closingNote:
    'Hommy, Friendly, and Care! Mari jadwalkan kunjungan ke Unit Dahlia Loka atau Gardenia Loka di Graha Raya untuk melihat langsung suasana rumah kedua buah hati Anda.',
  phoneDisplay: '+62 821-1317-3555',
  secondaryPhoneDisplay: '+62 852-1228-2691',
  instagramHandle: '@watermelon_islamic_daycare',
  instagramUrl: 'https://www.instagram.com/watermelon_islamic_daycare/',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
};
