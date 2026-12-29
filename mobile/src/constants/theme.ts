export const COLORS = {
  // Brand & Primary Greens (from Figma)
  primary: '#10B981', // Bright emerald CTA & Landing hero
  primaryDark: '#139A6D', // Deep emerald headers & role screen background
  forest: '#006C49', // Active Deliverer accent, pills, primary gig actions
  forestDark: '#057B25', // Back button border
  mintSoft: '#B7EBCE', // Badges, icon containers, muted header subtitle
  mintText: '#1E4F3A', // Text on mintSoft
  mintBg: '#E9F5EF', // Main screen background (Browse / My Gigs / Profile)
  noticeBg: '#E1F4E9', // Sheet errand summary strip
  noticeText: '#224637', // Sheet errand summary text
  neutralBadgeBg: '#E4E4EA', // Cancelled badge background
  neutralBadgeText: '#444E48', // Cancelled badge text

  // Surfaces & Borders
  background: '#FFFFFF',
  headerSurface: '#FAF8FF',
  surface: '#FFFFFF',
  surfaceSoft: '#F2F3FF',
  inputBg: '#F8F8FB',
  sheetInputBg: '#F8F9F8',
  attachmentBg: '#F8FAF9',
  attachmentBorder: '#87938D',
  border: '#BBCABF',
  borderSubtle: '#EAE8E4',
  borderLight: '#F3F4F6',
  sheetBorder: '#D9DEDB',
  radioBorder: '#777E7A',
  checkboxBorder: '#767676',

  // Text
  text: '#131B2E',
  textAlt: '#1E1E1E',
  ink: '#111827',
  sheetText: '#222424',
  textSecondary: '#3C4A42',
  slate: '#4B5563',
  grey: '#5D6360',
  textMuted: '#5C5652',
  textSubtle: '#9A9490',
  placeholder: '#9CA3AF',
  textFooter: '#BFB9B4',

  // Semantic & Accents
  darkButton: '#303131',
  avatarRing: '#FFEDD5',
  warning: '#D97706',
  star: '#FACC15',
  danger: '#C82530',
  dangerSoft: '#FFF3F3',
  error: '#EF4444',
  red: '#FF0000',
  white: '#FFFFFF',
  overlayWhite: 'rgba(255, 255, 255, 0.2)',
  backdrop: 'rgba(19, 27, 46, 0.45)',
  transparent: 'transparent',
} as const;

export const FONTS = {
  radio: 'RadioCanadaBig_400Regular',
  radioSemi: 'RadioCanadaBig_600SemiBold',
  wixMedium: 'WixMadeforDisplay_500Medium',
  wixSemi: 'WixMadeforDisplay_600SemiBold',
  wixBold: 'WixMadeforDisplay_700Bold',
  alanLight: 'AlanSans_300Light',
  alan: 'AlanSans_400Regular',
  alanMedium: 'AlanSans_500Medium',
  alanSemi: 'AlanSans_600SemiBold',
  dot42: 'font42dotSans_400Regular',
  dot42Bold: 'font42dotSans_700Bold',
  inter: 'Inter_400Regular',
  interBold: 'Inter_700Bold',
  mono: 'SourceCodePro_600SemiBold',
  cabinMedium: 'Cabin_500Medium',
  arimo: 'Arimo_400Regular',
  arimoBold: 'Arimo_700Bold',
  arimoItalic: 'Arimo_400Regular_Italic',
} as const;

export const SHADOWS = {
  soft: '0px 1px 1px rgba(0, 0, 0, 0.05)',
  cardBrowse: '0px 0.657px 0.657px rgba(0, 0, 0, 0.05)',
  cta: '0px 5.85px 7.313px -4.387px rgba(255, 107, 44, 0.2)',
  loginCta:
    '0px 17.168px 21.46px -4.292px rgba(255, 107, 44, 0.2), 0px 6.867px 8.584px -5.15px rgba(255, 107, 44, 0.2)',
  acceptGig:
    '0px 6.569px 9.853px -1.971px rgba(124, 45, 18, 0.2), 0px 2.627px 3.941px -2.627px rgba(124, 45, 18, 0.2)',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  hero: 40,
  full: 9999,
} as const;
