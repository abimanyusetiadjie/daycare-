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
  | 'hero-slide-1'
  | 'hero-slide-2'
  | 'hero-daycare'
  | 'banner-philosophy'
  | 'ruang-tidur'
  | 'ruang-main'
  | 'ruang-makan'
  | 'timeline-sambut'
  | 'timeline-nutrisi'
  | 'timeline-tidur'
  | 'tim-pengasuh-1'
  | 'tim-pengasuh-2'
  | 'hero-real-1-desktop'
  | 'hero-real-1-mobile'
  | 'hero-real-2-desktop'
  | 'hero-real-2-mobile'
  | 'hero-real-3-desktop'
  | 'hero-real-3-mobile'
  | 'real-reels-cinema'
  | 'real-plang-tamasya'
  | 'real-kemendikdasmen'
  | 'real-dp3ap2kb'
  | 'real-cctv-halaman'
  | 'real-logo-3d'
  | 'real-berkebun'
  | 'real-sensory-pompom'
  | 'real-balok-playhouse';

export interface SiteConfig {
  brandName: string;
  brandShortTop: string;
  brandShortBottom: string;
  tagline: string;
  ageRangeLabel: string;
  whatsappNumber: string;
  secondaryWhatsappNumber: string;
  address: {
    street: string;
    district: string;
    city: string;
    landmark: string;
    googleMapsUrl: string;
    coordinates: { lat: number; lng: number };
  };
  secondaryUnit: {
    name: string;
    street: string;
    district: string;
    phoneDisplay: string;
    googleMapsUrl: string;
  };
  operatingHours: {
    weekdays: string;
    saturday: string;
  };
  trustBadges: string[];
}

export interface HeroSlide {
  id: string;
  imageKey: DaycareImageKey;
  mobileImageKey?: DaycareImageKey;
  eyebrow: string;
  headline: string;
  subheadline: string;
  imageAlt: string;
}

export interface WelcomeStoryContent {
  leadStatement: string;
  paragraphs: string[];
  reelsTitle: string;
  reelsSubtitle: string;
  reelsUrl: string;
  reelsCtaLabel: string;
  highlightTags: string[];
}

export interface DailyReportEntry {
  time: string;
  activity: string;
  statusTag: string;
}

export interface DailyReportPreview {
  childLabel: string;
  dateLabel: string;
  moodLabel: string;
  entries: DailyReportEntry[];
  caregiverNote: string;
  caregiverSignature: string;
  kkaFootnote: string;
}

export interface DailyTimelineStep {
  id: 'sambut' | 'stimulasi' | 'nutrisi' | 'mandi-tidur' | 'laporan';
  timeLabel: string;
  shortTitle: string;
  headline: string;
  narrative: string;
  practicalPoints: [string, string];
  imageKey: DaycareImageKey;
  imageAlt: string;
}

export interface CareStandardItem {
  id: SopId;
  iconName: 'milk' | 'shield-check' | 'heart-handshake' | 'sparkles';
  title: string;
  editorialTag: string;
  cardSummary: string;
  imageKey: DaycareImageKey;
  imageAlt: string;
  sheetTitle: string;
  sheetIntro: string;
  sopHighlights: Array<{
    label: string;
    detail: string;
  }>;
  sampleBox?: {
    title: string;
    items: string[];
  };
}

export interface DailyRhythmStep {
  time: string;
  label: string;
  detail: string;
}

export interface AgeProgram {
  id: AgeGroupId;
  tabLabel: string;
  roomTitle: string;
  ageBadge: string;
  caregiverRatio: string;
  shortPhilosophy: string;
  imageKey: DaycareImageKey;
  imageAlt: string;
  focusPoints: [string, string, string];
  scheduleOptions: string[];
  dailyInclusions: string[];
  dailyRhythm: DailyRhythmStep[];
  ctaLabel: string;
}

export interface EnrichmentActivity {
  id: string;
  title: string;
  description: string;
  iconName: 'book-open' | 'palette' | 'sun' | 'heart' | 'stethoscope' | 'sparkles';
  reelUrl?: string;
  reelLabel?: string;
}

export interface CoreValueItem {
  keyword: string;
  subtitle: string;
  description: string;
}

export interface MosaicGalleryItem {
  id: string;
  title: string;
  categoryLabel: string;
  caption: string;
  badge: string;
  imageKey: DaycareImageKey;
  imageAlt: string;
  reelUrl?: string;
}

export interface ParentTestimonial {
  id: string;
  quote: string;
  parentName: string;
  childContext: string;
  verifiedSourceUrl?: string;
}

export interface OfficialRecognitionItem {
  id: string;
  title: string;
  institution: string;
  description: string;
  reelUrl?: string;
  reelLabel?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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

export interface FounderNote {
  eyebrow: string;
  quote: string;
  authorName: string;
  authorRole: string;
  reelsLabel: string;
  reelsUrl: string;
  founderReelUrl?: string;
}

export interface DaycareUnitOption {
  id: string;
  label: string;
  shortArea: string;
  messageSuffix: string;
}

export interface AgeOptionSlim {
  id: AgeGroupId;
  tabLabel: string;
  ageBadge: string;
}

export interface TeamProfileItem {
  id: string;
  name: string;
  role: string;
  badge: string;
  summary: string;
  imageKey: DaycareImageKey;
  imageAlt: string;
}

export interface AboutPageContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  visionTitle: string;
  visionText: string;
  missionTitle: string;
  missionPoints: string[];
  approachTitle: string;
  approachParagraphs: string[];
  teamTitle: string;
  teamIntro: string;
  teamChecksTitle: string;
  teamChecks: string[];
  teamProfiles: TeamProfileItem[];
}

export interface FooterContent {
  closingNote: string;
  phoneDisplay: string;
  secondaryPhoneDisplay: string;
  instagramHandle: string;
  instagramUrl: string;
  reelsUrl: string;
  threadsUrl?: string;
}
