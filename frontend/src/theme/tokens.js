/**
 * ARCTOS Polar Design Tokens
 * Restrained, high-contrast polar design system for Antarctic Research Operations.
 */

export const THEME_TOKENS = {
  light: {
    bg: '#F5F8FA',
    card: '#FFFFFF',
    cardBorder: 'rgba(23, 35, 46, 0.08)',
    textPrimary: '#142330',
    textSecondary: '#5A7285',
    textMuted: '#839DB2',
    accent: '#0E8388',
    accentHover: '#0B6E72',
    accentSubtle: 'rgba(14, 131, 136, 0.10)',
    scrim: 'linear-gradient(180deg, rgba(245, 248, 250, 0.82) 0%, rgba(245, 248, 250, 0.96) 100%)',
    chart: {
      solar: '#D97706',
      wind: '#0E8388',
      generator: '#64748B',
      load: '#2563EB',
      battery: '#059669',
      grid: '#E2E8F0',
      tooltipBg: '#FFFFFF',
      tooltipBorder: '#CBD5E1',
      tooltipText: '#0F172A',
    }
  },
  dark: {
    bg: '#091017',
    card: '#131E2A',
    cardBorder: 'rgba(255, 255, 255, 0.08)',
    textPrimary: '#E6F0F6',
    textSecondary: '#839DB2',
    textMuted: '#5A7285',
    accent: '#1EADC1',
    accentHover: '#38BDF8',
    accentSubtle: 'rgba(30, 173, 193, 0.15)',
    scrim: 'linear-gradient(180deg, rgba(9, 16, 23, 0.72) 0%, rgba(9, 16, 23, 0.94) 100%)',
    chart: {
      solar: '#F59E0B',
      wind: '#1EADC1',
      generator: '#94A3B8',
      load: '#60A5FA',
      battery: '#10B981',
      grid: '#1E293B',
      tooltipBg: '#131E2A',
      tooltipBorder: '#334155',
      tooltipText: '#F1F5F9',
    }
  }
};
