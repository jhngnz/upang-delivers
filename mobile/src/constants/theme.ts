export const COLORS = {
  // Brand & Primary Greens (from Figma)
  primary: '#10B981', // Bright emerald CTA & Landing hero
  primaryDark: '#139A6D', // Deep emerald headers & role screen background
  forest: '#006C49', // Active Deliverer accent, pills, primary gig actions
  forestDark: '#057B25', // Back button border
  mintSoft: '#B7EBCE', // Badges, icon containers, muted header subtitle
  mintText: '#1E4F3A', // Text on mintSoft
  mintBg: '#E9F5EF', // Main screen background (Browse / My Gigs)

  // Surfaces & Borders
  background: '#FFFFFF',
  headerSurface: '#FAF8FF',
  surface: '#FFFFFF',
  surfaceSoft: '#F2F3FF',
  border: '#BBCABF',
  borderSubtle: '#EAE8E4',
  borderLight: '#F3F4F6',

  // Text
  text: '#131B2E',
  textAlt: '#1E1E1E',
  textSecondary: '#3C4A42',
  textMuted: '#5C5652',
  textSubtle: '#9A9490',
  placeholder: '#9CA3AF',
  textFooter: '#BFB9B4',

  // Semantic & Accents
  darkButton: '#131B2E',
  avatarRing: '#FFEDD5',
  warning: '#D97706',
  error: '#EF4444',
  white: '#FFFFFF',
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
