import type { ImageMetadata } from 'astro';
import type {
  AgeProgram,
  CareStandardItem,
  DailyTimelineTab,
  DaycareImageKey,
  DaycareUnitOption,
  FaqItem,
  FooterContent,
  FounderNote,
  HeroContent,
  NavLinkItem,
  ParentTestimonial,
  SectionHeaderCopy,
  SiteConfig,
  SpaceGalleryItem,
  TourBookingOption,
} from './types';

/*
 * ============================================================================
 * CHECKLIST PEMBARUAN KONTEN ASLI (OWNER HANDOFF — CUKUP EDIT FILE INI SAJA)
 * ============================================================================
 * 1. Foto Asli (9 file): Timpa langsung file .webp di src/assets/images/
 *    dengan nama file yang sama (target < 100 KB, rasio 4:3, 16:10, dan 1:1).
 * 2. Profil Founder: Perbarui `founderNote.authorName` & `founderNote.quote`
 *    dari Highlight "Profil Founder" IG @watermelon_islamic_daycare.
 * 3. Rasio Pengasuh & Lembur: Isi angka rasio pasti pada `agePrograms[].caregiverRatio`
 *    serta tarif lembur spesifik pada `faqItems` (id: 'jam-operasional-jemput').
 * 4. Testimoni Verbatim: Ganti `parentTestimonials` dengan kutipan asli dari
 *    Highlight "Testimonial" IG (jaga maksimal ~180 karakter per kartu).
 * ============================================================================
 */

import heroDaycareImg from '../assets/images/hero-daycare.webp';
import ruangTidurImg from '../assets/images/ruang-tidur.webp';
import ruangMainImg from '../assets/images/ruang-main.webp';
import ruangMakanImg from '../assets/images/ruang-makan.webp';
import timelineSambutImg from '../assets/images/timeline-sambut.webp';
import timelineNutrisiImg from '../assets/images/timeline-nutrisi.webp';
import timelineTidurImg from '../assets/images/timeline-tidur.webp';
import timPengasuh1Img from '../assets/images/tim-pengasuh-1.webp';
import timPengasuh2Img from '../assets/images/tim-pengasuh-2.webp';

/**
 * Local ImageMetadata registry for astro:assets (<Image> & getImage()).
 * Replace any .webp file inside src/assets/images/ with real Watermelon Islamic Daycare
 * photography keeping the same filename to preserve zero-broken-image builds.
 */
export const daycareImages: Record<DaycareImageKey, ImageMetadata> = {
  'hero-daycare': heroDaycareImg,
  'ruang-tidur': ruangTidurImg,
  'ruang-main': ruangMainImg,
  'ruang-makan': ruangMakanImg,
  'timeline-sambut': timelineSambutImg,
  'timeline-nutrisi': timelineNutrisiImg,
  'timeline-tidur': timelineTidurImg,
  'tim-pengasuh-1': timPengasuh1Img,
  'tim-pengasuh-2': timPengasuh2Img,
};

export const timelineImageMap: Partial<Record<DailyTimelineTab['id'], ImageMetadata>> = {
  sambut: timelineSambutImg,
  nutrisi: timelineNutrisiImg,
  'mandi-tidur': timelineTidurImg,
};

export const galleryImageMap: Record<string, ImageMetadata> = {
  'ruang-tidur': ruangTidurImg,
  'ruang-main': ruangMainImg,
  'ruang-makan': ruangMakanImg,
  'tim-pengasuh-1': timPengasuh1Img,
  'tim-pengasuh-2': timPengasuh2Img,
};

export const siteConfig: SiteConfig = {
  brandName: 'Watermelon Islamic Daycare',
  tagline:
    'Taman penitipan ramah anak berbasis pendidikan agama Islam di Graha Raya, Tangerang Selatan — rumah kedua yang hangat, aman, dan terukur untuk usia 3 bulan hingga 6 tahun.',
  ageRangeLabel: 'USIA 3 BULAN – 6 TAHUN · GRAHA RAYA',
  // Tercatat di direktori resmi (Glints): 0821-1317-3555 (bio IG tertulis 08211317355; Unit 2 Gardenia Loka: 0852-1228-2691)
  whatsappNumber: '6282113173555',
  address: {
    street: 'Jl. Graha Raya Dahlia Loka Blok RB 3 No. 4',
    district: 'Pondok Jagung Timur, Serpong Utara',
    city: 'Kota Tangerang Selatan, Banten 15326',
    landmark:
      'Kawasan Graha Raya (tersedia juga Unit 2 di Jl. Gardenia Loka No. 2 Blok E4C, dekat Paku Jaya)',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Watermelon+Islamic+Daycare+Graha+Raya+Dahlia+Loka+Tangerang+Selatan',
    coordinates: { lat: -6.2465, lng: 106.669 },
  },
  operatingHours: {
    weekdays: 'Senin – Jumat, 07.00 – 19.00 WIB',
    saturday: 'Sabtu (Kunjungan / Survey dengan Janji Temu)',
  },
  trustBadges: ['CCTV Real-Time', 'Islami & Pro-ASI', 'Laporan Harian'],
};

export const officialRecognitionBadges: string[] = [
  'Program TAMASYA',
  'Binaan DP3AP2KB Tangsel',
  'Kunjungan Kemendikdasmen',
];

export const navLinks: NavLinkItem[] = [
  { label: 'Rutinitas', href: '#rutinitas' },
  { label: 'Standar SOP', href: '#standar' },
  { label: 'Program Usia', href: '#program' },
  { label: 'Ruang & Lokasi', href: '#lokasi' },
];

export const heroContent: HeroContent = {
  headline: 'Rumah kedua yang hangat dan Islami untuk si kecil tumbuh setiap hari.',
  subheadline:
    'Support system tenang bagi orang tua bekerja di Graha Raya — makan sehat non-MSG, penanganan ASIP rapi, mandi sore air hangat, dan laporan harian digital.',
  primaryCtaLabel: 'Jadwalkan Kunjungan',
  secondaryLinkLabel: 'Lihat rutinitas harian',
  secondaryLinkHref: '#rutinitas',
  imageAlt: 'Suasana pagi yang hangat dan ramah anak di Watermelon Islamic Daycare Graha Raya',
  photoCaption: '07.00 – 19.00 WIB · Hommy, Friendly & Care',
};

export const sectionHeaders: Record<
  'timeline' | 'standards' | 'programs' | 'spaces' | 'faqLocation',
  SectionHeaderCopy
> = {
  timeline: {
    eyebrow: 'SEHARI DI RUMAH KEDUA',
    title: 'Setiap hari mengalir hangat dari pagi hingga pulang',
    subtitle: 'Dari salam pagi, makan sehat, mandi air hangat, hingga laporan sore di genggaman Anda.',
  },
  standards: {
    eyebrow: 'STANDAR PENGASUHAN & KEAMANAN',
    title: 'Prosedur jelas dan binaan resmi yang bisa diverifikasi',
    subtitle:
      'Ketuk setiap pilar untuk melihat SOP ASIP & nutrisi, keamanan CCTV, binaan TAMASYA, serta jadwal disinfektan.',
  },
  programs: {
    eyebrow: 'PROGRAM USIA 3 BULAN – 6 TAHUN',
    title: 'Pendampingan sesuai tahap tumbuh buah hati Anda',
  },
  spaces: {
    eyebrow: 'RUANG, TIM & CERITA ORANG TUA',
    title: 'Mengenal unit Graha Raya dan kehangatan keseharian anak',
  },
  faqLocation: {
    eyebrow: 'PERTANYAAN PENTING & LOKASI',
    title: 'Hal yang paling sering ditanyakan orang tua',
  },
};

export const dailyTimelineTabs: DailyTimelineTab[] = [
  {
    id: 'sambut',
    timeLabel: '07.30',
    shortTitle: 'Sambut',
    headline: 'Disambut hangat dengan salam, doa pagi, dan cek kondisi',
    narrative:
      'Setiap pagi dimulai dengan salam dan sambutan hangat agar si kecil berpisah dengan tenang. Pengasuh mencatat pesan serta kondisi anak dari orang tua.',
    practicalPoints: [
      'Pembiasaan salam ramah, cuci tangan, dan pengecekan suhu tubuh pagi',
      'Serah terima botol ASIP berlabel nama dan perlengkapan pribadi anak',
    ],
    imageSrc: timelineSambutImg.src,
    imageAlt: 'Penyambutan pagi ramah anak dan pengecekan kondisi di Watermelon Islamic Daycare',
  },
  {
    id: 'nutrisi',
    timeLabel: '11.30',
    shortTitle: 'Nutrisi',
    headline: 'Makan siang bergizi, pembiasaan doa, dan stimulasi ceria',
    narrative:
      'Usai bermain motorik, craft, dan mengaji ceria tanpa paksaan, anak menyantap hidangan bergizi seimbang. Pembiasaan doa dan adab makan ditanamkan dengan lembut.',
    practicalPoints: [
      'Hidangan halal sehat sesuai tahapan usia dan penghangatan ASIP suhu terkontrol',
      'Pembiasaan doa sebelum makan, cuci tangan mandiri, serta camilan buah sehat',
    ],
    imageSrc: timelineNutrisiImg.src,
    imageAlt: 'Suasana makan siang sehat dan pembiasaan adab Islami di Watermelon Islamic Daycare',
  },
  {
    id: 'mandi-tidur',
    timeLabel: '13.30',
    shortTitle: 'Mandi & Tidur',
    headline: 'Istirahat siang tenang lalu mandi sore air hangat',
    narrative:
      'Si kecil beristirahat di ruang tidur ber-AC yang bersih dan rutin didisinfektan. Menjelang sore, anak dimandikan air hangat agar pulang segar kembali.',
    practicalPoints: [
      'Ruang istirahat terpisah termasuk unit khusus bayi WMD-1 (Baby)',
      'Mandi sore air hangat, ganti baju bersih, dan persiapan pulang rapi',
    ],
    imageSrc: timelineTidurImg.src,
    imageAlt: 'Ruang istirahat siang yang tenang dan bersih di Watermelon Islamic Daycare',
  },
  {
    id: 'laporan',
    timeLabel: '16.30',
    shortTitle: 'Laporan',
    headline: 'Laporan harian dan rapor tumbuh kembang untuk Bunda',
    narrative:
      'Setiap sore Anda menerima ringkasan makan, tidur, dan aktivitas harian si kecil. Secara berkala tersedia Rapor Tumbuh Kembang KKA bersama Kader Posyandu.',
    practicalPoints: [
      'Catatan harian makan, ASIP, durasi tidur, mandi sore, serta aktivitas mengaji/bermain',
      'Pemantauan BB/TB & Rapor KKA (Tamasya) — "Jejak Cinta Si Kecil untuk Bunda"',
    ],
    reportPreview: {
      childLabel: 'Aisyah · 18 Bulan',
      dateLabel: 'Laporan Harian Digital · Contoh',
      moodLabel: 'Ceria & Tenang',
      entries: [
        {
          time: '07.40',
          activity: 'Salam pagi, cek suhu & serah terima',
          statusTag: '36,5°C',
        },
        {
          time: '11.40',
          activity: 'Nasi tim salmon brokoli & buah pir',
          statusTag: 'Lahap',
        },
        {
          time: '13.15',
          activity: 'Tidur siang di ruang ber-AC tenang',
          statusTag: '1j 45m',
        },
        {
          time: '15.30',
          activity: 'Mandi sore air hangat & ganti baju',
          statusTag: 'Segar',
        },
      ],
      caregiverNote:
        'Alhamdulillah hari ini Aisyah antusias mengaji ceria, menirukan doa sebelum makan, fokus kolase motorik halus, dan tidur siang nyenyak.',
      caregiverSignature: 'Tim Pengasuh Watermelon',
    },
  },
];

export const careStandards: CareStandardItem[] = [
  {
    id: 'pro-asi-gizi',
    iconName: 'milk',
    title: 'Pro-ASI & Nutrisi',
    cardSummary: 'Penanganan ASIP rapi & makan sehat harian',
    sheetTitle: 'SOP Pro-ASI, MPASI & Nutrisi Harian',
    sheetIntro:
      'Kami mendukung ibu bekerja menyusui lewat penyimpanan ASIP berlabel serta penyajian makanan halal bergizi seimbang dengan pembiasaan doa dan adab makan.',
    sopHighlights: [
      {
        label: 'Penyimpanan & Pelabelan ASIP',
        detail:
          'Setiap wadah ASIP diterima dalam cooler bag, diperiksa label nama, tanggal, dan jam perah, lalu disimpan di chiller/freezer khusus ASIP dengan prinsip FIFO.',
      },
      {
        label: 'Penghangatan & Penyajian Anti Bingung Puting',
        detail:
          'ASIP dicairkan bertahap dan dihangatkan dengan bottle warmer suhu terkontrol maksimal 40°C tanpa microwave, disajikan via cup feeder, sendok, atau dot sesuai kebiasaan rumah untuk mencegah bingung puting.',
      },
      {
        label: 'Makan Segar Halal Tanpa MSG Berlebih',
        detail:
          'Makan siang dan camilan buah disiapkan segar setiap waktu makan tanpa tambahan MSG maupun gula-garam berlebih (khususnya MPASI bayi), diiringi pembiasaan cuci tangan dan doa sebelum makan.',
      },
      {
        label: 'Penyesuaian Tekstur MPASI & Catatan Alergi',
        detail:
          'Tahapan tekstur MPASI serta daftar pantangan alergi dicatat sejak pendaftaran dan diverifikasi ulang oleh tim sebelum disajikan agar setiap porsi aman bagi si kecil.',
      },
    ],
    sampleBox: {
      title: 'Contoh Menu 3 Hari & Protokol ASIP',
      items: [
        'Senin: Sup bola daging wortel-bayam, nasi lembut, camilan buah segar & puding susu lembut',
        'Selasa: Nasi tim ikan salmon brokoli, tahu kukus, camilan pisang panggang & buah pir',
        'Rabu: Soto ayam kampung bening, perkedel kentang panggang, camilan alpukat & jeruk manis',
        'Protokol ASIP: Wajib label nama, tanggal, dan jam perah; sisa ASIP yang telah dihangatkan tidak digunakan ulang demi keamanan bayi',
      ],
    },
  },
  {
    id: 'keamanan-cctv',
    iconName: 'shield-check',
    title: 'Keamanan & CCTV',
    cardSummary: 'Akses CCTV orang tua & binaan resmi dinas',
    sheetTitle: 'Keamanan CCTV & Kredibilitas Lembaga',
    sheetIntro:
      'Watermelon Islamic Daycare menghadirkan lingkungan ramah anak dengan akses CCTV sekaligus aktif dalam pembinaan resmi instansi pendidikan dan perlindungan anak.',
    sopHighlights: [
      {
        label: 'Akses Pantau CCTV Orang Tua',
        detail:
          'Tersedia fasilitas akses pemantauan CCTV di area aktivitas anak selama jam operasional agar orang tua dapat bekerja dengan tenang.',
      },
      {
        label: 'Program TAMASYA & DP3AP2KB Tangsel',
        detail:
          'Tergabung dalam program Taman Asuh Sayang Anak (TAMASYA) Kemendukbangga/BKKBN Provinsi Banten serta menerima monitoring pembinaan resmi DP3AP2KB Kota Tangerang Selatan.',
      },
      {
        label: 'Kunjungan Riset Kemendikdasmen',
        detail:
          'Menjadi lokasi kunjungan lapangan Ditjen PAUD Kemendikdasmen dalam rangka penyusunan panduan penyelenggaraan Taman Penitipan Anak/Daycare.',
      },
      {
        label: 'Akses Pintu & Verifikasi Penjemput',
        detail:
          'Area gerbang dan pintu masuk terkontrol; penjemputan anak yang diwakilkan wajib konfirmasi tertulis dari orang tua terdaftar sebelum penyerahan.',
      },
    ],
    sampleBox: {
      title: 'Protokol Keamanan & Kunjungan Lokasi',
      items: [
        'Kunjungan survey calon orang tua dijadwalkan melalui janji temu WhatsApp agar aktivitas dan tidur siang anak tetap kondusif',
        'Penjemputan yang diwakilkan wajib menginformasikan nama lengkap dan identitas penjemput kepada admin resmi',
        'Tersedia dua unit terpisah di kawasan perumahan Graha Raya yang tenang: Dahlia Loka dan Gardenia Loka',
      ],
    },
  },
  {
    id: 'pengasuh-terlatih',
    iconName: 'heart-handshake',
    title: 'Pendamping Islami',
    cardSummary: 'Pengasuhan hangat, adab & tanpa paksaan',
    sheetTitle: 'Tim Pengasuh, Bimbingan Teknis & Adab',
    sheetIntro:
      'Dengan semangat "Hommy, Friendly, and Care!", pengasuh dan guru mendampingi anak dengan penuh kasih sayang, bimbingan teknis rutin, dan nilai Islami yang menyenangkan.',
    sopHighlights: [
      {
        label: 'Nilai Islami Menyenangkan Tanpa Paksaan',
        detail:
          'Pembiasaan doa harian, salam, adab & akhlak, kisah Nabi, pengenalan huruf hijaiyah, mengaji ceria, serta praktik ibadah ringan dikenalkan lewat bermain.',
      },
      {
        label: 'Unit Terpisah WMD-1 (Baby) & Adaptasi Tenang',
        detail:
          'Area bayi WMD-1 dipisah dari kelas balita agar ritme menyusu dan tidur bayi tetap tenang tanpa terganggu aktivitas bermain anak yang lebih besar, disertai masa adaptasi bertahap tanpa buru-buru.',
      },
      {
        label: 'Bimbingan Teknis & Pengembangan Tim',
        detail:
          'Tim pengasuh dan pengelola rutin mengikuti bimbingan teknis pengasuhan ramah anak, evaluasi tumbuh kembang, serta kesiapsiagaan pertolongan pertama dasar.',
      },
      {
        label: 'Kemitraan Hangat Bersama Keluarga',
        detail:
          'Hubungan erat dengan orang tua dibangun melalui komunikasi harian serta agenda kebersamaan seperti Gathering Keluarga dan Bukber Ramadhan.',
      },
    ],
    sampleBox: {
      title: 'Fokus Pembiasaan Harian di Watermelon',
      items: [
        'Pembiasaan doa sehari-hari, salam, serta adab terhadap orang tua, guru, dan teman',
        'Mengaji ceria, pengenalan huruf hijaiyah, dan kisah teladan Nabi sesuai usia',
        'Stimulasi motorik halus-kasar, craft kreatif, playground, dan storytelling interaktif',
      ],
    },
  },
  {
    id: 'kesehatan-kebersihan',
    iconName: 'sparkles',
    title: 'Sehat & Higienis',
    cardSummary: 'Disinfektan rutin, KKA Posyandu & SOP demam',
    sheetTitle: 'SOP Disinfektan, KKA Posyandu & Anak Demam',
    sheetIntro:
      'Kebersihan area bermain dijaga melalui disinfeksi rutin, sementara pertumbuhan dan kesehatan anak dipantau berkala bersama kader Posyandu RW 11 Paku Jaya.',
    sopHighlights: [
      {
        label: 'Disinfektan Ruang & Mainan Rutin',
        detail:
          'Ruang aktivitas, matras, dan perlengkapan bermain dibersihkan serta didisinfektan secara berkala memakai cairan ramah anak agar higienitas selalu terjaga.',
      },
      {
        label: 'Pemantauan KKA & Imunisasi Berkala',
        detail:
          'Bekerja sama dengan Kader Posyandu Matahari RW 11 Paku Jaya untuk pemantauan berat/tinggi badan, evaluasi Kartu Kembang Anak (KKA), dan dukungan program imunisasi.',
      },
      {
        label: 'Skrining Kondisi Pagi Harian',
        detail:
          'Suhu tubuh dan kebugaran anak dicek setiap kedatangan pagi di area sambut sebelum anak bergabung bermain bersama teman-teman.',
      },
      {
        label: 'SOP Penanganan Anak Demam',
        detail:
          'Bila suhu anak mencapai >= 37,8°C atau tampak lemas, anak didampingi di area istirahat terpisah, dikompres hangat, dipantau tiap 30 menit, dan orang tua segera dihubungi tanpa pemberian obat sebelum izin tertulis.',
      },
    ],
    sampleBox: {
      title: 'Program Kesehatan & Aturan Istirahat Sakit',
      items: [
        'Rutin: pembersihan ruang ber-AC dan penyemprotan disinfektan ramah anak pada area main & istirahat',
        'Berkala: penimbangan BB/TB, evaluasi KKA, dan penerbitan Rapor Tumbuh Kembang Anak Tamasya',
        'SOP Demam: anak beristirahat di rumah hingga pulih (24 jam bebas demam tanpa obat) demi kenyamanan si kecil dan teman lainnya',
      ],
    },
  },
];

export const agePrograms: AgeProgram[] = [
  {
    id: 'bayi',
    tabLabel: 'Bayi',
    ageBadge: '3 – 12 Bulan',
    // Konfirmasi angka rasio persis (mis. 1:2) ke pengelola sebelum rilis final bila ingin ditampilkan numerik
    caregiverRatio: 'Unit WMD-1 (Baby) · Pendamping Khusus',
    shortPhilosophy:
      'Pengasuhan penuh kelembutan di unit khusus bayi WMD-1 yang mengikuti ritme menyusu, tidur, dan kenyamanan pribadi setiap bayi.',
    focusPoints: [
      'Penyimpanan ASIP terlabel rapi serta pendampingan tahapan MPASI sesuai catatan orang tua',
      'Tummy time, stimulasi sensorik lembut, serta murattal dan sapaan hangat yang menenangkan',
      'Ruang istirahat bayi terpisah ber-AC yang bersih dan rutin didisinfektan',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Insidental'],
    dailyInclusions: ['Manajemen ASIP & MPASI', 'Mandi Air Hangat', 'Laporan Harian & KKA', 'CCTV'],
    dailyRhythmPreview: [
      { time: '07.30', label: 'Sambut & ASIP' },
      { time: '09.30', label: 'Tummy Time & Tidur Pagi' },
      { time: '11.30', label: 'MPASI & Istirahat' },
      { time: '15.30', label: 'Mandi Hangat & Laporan' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Bayi',
  },
  {
    id: 'toddler',
    tabLabel: 'Toddler',
    ageBadge: '1 – 3 Tahun',
    caregiverRatio: 'Kelompok Kecil Terpantau',
    shortPhilosophy:
      'Ruang eksplorasi aman untuk melatih motorik, kosakata, pembiasaan salam-doa pendek, dan kemandirian awal si kecil.',
    focusPoints: [
      'Aktivitas craft sensorik (seperti kolase), bermain playground, dan latihan motorik halus-kasar',
      'Pembiasaan salam, doa sebelum makan, mencuci tangan, serta interaksi hangat bersama teman',
      'Pemantauan tumbuh kembang berkala lewat Rapor KKA (Tamasya) bersama Kader Posyandu',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Insidental'],
    dailyInclusions: ['Makan & Camilan Buah', 'Mandi Sore Hangat', 'Laporan Harian & KKA', 'CCTV'],
    dailyRhythmPreview: [
      { time: '07.30', label: 'Salam & Main Bebas' },
      { time: '09.30', label: 'Craft & Playground' },
      { time: '11.30', label: 'Makan & Tidur Siang' },
      { time: '15.30', label: 'Mandi Sore & Laporan' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Toddler',
  },
  {
    id: 'preschool',
    tabLabel: 'Preschool',
    ageBadge: '3 – 6 Tahun',
    caregiverRatio: 'Kelompok Belajar Terarah',
    shortPhilosophy:
      'Menumbuhkan karakter Islami, rasa percaya diri, dan kemandirian sebelum jenjang sekolah dasar lewat bermain tanpa paksaan.',
    focusPoints: [
      'Mengaji ceria, pengenalan huruf hijaiyah, kisah teladan Nabi, dan praktik ibadah ringan',
      'Storytelling, proyek kreativitas, serta permainan kelompok untuk melatih berbagi dan empati',
      'Pembiasaan kemandirian harian: merapikan mainan, adab makan, dan komunikasi positif',
    ],
    scheduleOptions: ['Full Day (07.00–19.00)', 'Half Day', 'Harian / Insidental'],
    dailyInclusions: ['Makan & Camilan Buah', 'Mengaji & Adab Harian', 'Mandi Sore & Laporan', 'CCTV'],
    dailyRhythmPreview: [
      { time: '07.30', label: 'Salam & Doa Pagi' },
      { time: '09.30', label: 'Mengaji & Kreativitas' },
      { time: '11.30', label: 'Makan & Istirahat' },
      { time: '15.30', label: 'Storytelling & Mandi' },
    ],
    ctaLabel: 'Tanya Kuota & Biaya Kelas Preschool',
  },
];

export const spaceGalleryItems: SpaceGalleryItem[] = [
  {
    id: 'ruang-tidur',
    category: 'ruang',
    title: 'Unit Bayi WMD-1 & Ruang Istirahat',
    subtitle: 'Area Tenang · Ber-AC & Disinfektan Rutin',
    caption:
      'Ruang istirahat nyaman dan terpisah khusus bayi serta balita agar tidur siang lebih lelap.',
    imageSrc: ruangTidurImg.src,
    imageAlt: 'Unit bayi WMD-1 dan ruang istirahat siang di Watermelon Islamic Daycare',
    badge: 'Unit WMD-1 (Baby)',
  },
  {
    id: 'ruang-main',
    category: 'ruang',
    title: 'Area Playground & Sensorik',
    subtitle: 'Graha Raya · Motorik & Kreativitas',
    caption:
      'Area bermain dan kegiatan craft harian untuk melatih motorik, fokus, serta keberanian bereksplorasi.',
    imageSrc: ruangMainImg.src,
    imageAlt: 'Area playground dan stimulasi sensorik Watermelon Islamic Daycare Graha Raya',
    badge: 'Disinfektan Rutin',
  },
  {
    id: 'ruang-makan',
    category: 'ruang',
    title: 'Area Nutrisi & Pembiasaan Adab',
    subtitle: 'Zona Pro-ASI · Doa & Makan Bersama',
    caption:
      'Suasana makan bersama yang hangat diiringi doa harian dan pengelolaan ASIP rapi bagi kelas bayi.',
    imageSrc: ruangMakanImg.src,
    imageAlt: 'Area makan dan nutrisi anak di Watermelon Islamic Daycare',
    badge: 'Pro-ASI & Halal',
  },
  {
    id: 'tim-pengasuh-1',
    category: 'tim',
    title: 'Tim Pengasuh Unit WMD-1',
    subtitle: 'Pendamping Bayi · Hommy, Friendly & Care',
    caption:
      'Mendampingi rutinitas ASIP, MPASI, mandi sore, dan adaptasi bayi dengan penuh kesabaran.',
    imageSrc: timPengasuh1Img.src,
    imageAlt: 'Tim pengasuh unit bayi WMD-1 Watermelon Islamic Daycare',
    badge: 'Bimbingan Teknis',
  },
  {
    id: 'tim-pengasuh-2',
    category: 'tim',
    title: 'Tim Guru & Pendamping KKA',
    subtitle: 'Stimulasi Islami · Program TAMASYA',
    caption:
      'Memandu mengaji ceria, storytelling, serta penyusunan Rapor Tumbuh Kembang Anak berkala.',
    imageSrc: timPengasuh2Img.src,
    imageAlt: 'Tim guru dan pendamping tumbuh kembang Watermelon Islamic Daycare',
    badge: 'Binaan DP3AP2KB',
  },
];

// Contoh kutipan selaras pengalaman orang tua di Graha Raya — dapat diganti langsung dengan testimoni verbatim dari Highlight "Testimonial" IG @watermelon_islamic_daycare
export const parentTestimonials: ParentTestimonial[] = [
  {
    id: 'testi-1',
    quote:
      'Suasananya benar-benar hommy dan bikin tenang. Sepulang dari daycare anak makin lancar doa sebelum makan dan selalu cerita serunya mengaji.',
    parentName: 'Bunda di Graha Raya',
    childContext: 'Kelas Toddler · Orang Tua Aktif',
  },
  {
    id: 'testi-2',
    quote:
      'Sangat terbantu jam operasionalnya sampai pukul 19.00 WIB dan ada pantauan CCTV. Penanganan ASIP di unit bayi juga rapi dan komunikatif.',
    parentName: 'Ibu Pekerja, Serpong Utara',
    childContext: 'Unit WMD-1 (Baby) · Orang Tua Aktif',
  },
  {
    id: 'testi-3',
    quote:
      'Suka sekali dengan Rapor Tumbuh Kembang KKA dan kegiatan Posyandu rutinnya. Kami jadi paham perkembangan motorik dan berat badan anak secara terukur.',
    parentName: 'Ayah & Bunda, Paku Jaya',
    childContext: 'Kelas Toddler · Program TAMASYA',
  },
  {
    id: 'testi-4',
    quote:
      'Kegiatan craft dan playground-nya variatif jadi anak tidak pernah bosan. Pengasuhnya ramah, sabar, dan pembiasaan adabnya terasa nyata di rumah.',
    parentName: 'Bunda di Bintaro – Graha Raya',
    childContext: 'Kelas Preschool · Orang Tua Aktif',
  },
];

export const founderNote: FounderNote = {
  quote:
    'Anak bukan sekadar dititipkan, melainkan ditemani tumbuh dengan adab lembut dan hati gembira layaknya di rumah sendiri.',
  // OWNER_TODO: ganti dengan nama resmi Founder dari Highlight "Profil Founder" IG
  authorName: 'Founder & Pengelola',
  authorRole: 'Watermelon Islamic Daycare · Graha Raya',
  reelsLabel: 'Lihat Reels Suasana',
  reelsUrl: 'https://www.instagram.com/watermelon_islamic_daycare/reels/',
};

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
    question: 'Bagaimana SOP jika anak demam atau kurang sehat?',
    answer:
      'Anak segera didampingi di ruang istirahat terpisah, dikompres hangat, dan suhunya dipantau setiap 30 menit. Tim langsung menghubungi orang tua untuk penjemputan dan tidak memberikan obat tanpa izin tertulis. Anak dapat kembali bergabung setelah 24 jam bebas demam tanpa obat demi kenyamanan bersama.',
  },
  {
    id: 'jam-operasional-jemput',
    question: 'Jam berapa operasional dan bagaimana jika telat jemput?',
    answer:
      'Jam operasional layanan reguler berlangsung Senin hingga Jumat pukul 07.00 – 19.00 WIB sehingga sangat membantu ritme orang tua bekerja di area Tangsel–Jakarta. Bila terkendala lalu lintas saat menjemput, silakan konfirmasi lebih awal via WhatsApp agar tim dapat menyiapkan pendampingan sesuai ketentuan lembur yang berlaku.',
  },
  {
    id: 'asip-perlengkapan',
    question: 'Bagaimana prosedur ASIP & perlengkapan unit bayi (WMD-1)?',
    answer:
      'ASIP dibawa dalam cooler bag dengan label nama, tanggal, dan jam perah di setiap wadah agar langsung disimpan rapi di chiller/freezer khusus ASIP. Perlengkapan harian seperti baju ganti, popok, botol minum, dan alat mandi pribadi dibawa dalam tas berlabel nama untuk disimpan di area masing-masing anak.',
  },
  {
    id: 'lokasi-survey',
    question: 'Di mana lokasi unit Graha Raya dan kapan bisa survey?',
    answer:
      'Kami berada di kawasan perumahan Graha Raya, Tangerang Selatan — yaitu di Dahlia Loka Blok RB 3 No. 4 (Pondok Jagung Timur) dan Unit 2 di Gardenia Loka No. 2 Blok E4C. Kunjungan survey lokasi dibuka dengan janji temu melalui WhatsApp agar jadwal bermain dan tidur siang anak-anak tetap nyaman terjaga.',
  },
  {
    id: 'adaptasi-rapor-kka',
    question: 'Apakah ada masa adaptasi (trial) & laporan perkembangan?',
    answer:
      'Ya, kami mendampingi proses adaptasi bertahap tanpa buru-buru—orang tua juga dapat memilih opsi penitipan harian sebelum paket bulanan agar si kecil mengenal lingkungan dengan tenang. Selain laporan harian makan, tidur, mandi, dan aktivitas, tersedia pula pemantauan tumbuh kembang berkala lewat Rapor KKA dalam program TAMASYA bersama Kader Posyandu setempat.',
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
    label: 'Tanya Biaya Dulu',
    messagePhrase: '',
  },
];

export const footerContent: FooterContent = {
  closingNote:
    'Hommy, Friendly, and Care! Mari jadwalkan kunjungan ke Graha Raya untuk melihat langsung suasana rumah kedua yang ramah anak dan Islami.',
  phoneDisplay: '+62 821-1317-3555',
  secondaryPhoneDisplay: 'Unit 2 (Gardenia Loka): +62 852-1228-2691',
  instagramHandle: '@watermelon_islamic_daycare',
  instagramUrl: 'https://www.instagram.com/watermelon_islamic_daycare/',
};
