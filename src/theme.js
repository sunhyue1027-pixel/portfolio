import { createTheme } from '@mui/material/styles';

/**
 * 컬러칩으로 바꿀 수 있는 포인트 컬러 목록
 * - key: 저장·식별용 이름
 * - main: 포인트 컬러 (블록, 버튼 배경)
 * - dark: 밝은 배경 위 글자용 진한 색 (명도 대비 확보)
 * - label: 화면 표시용 이름
 */
export const ACCENT_COLORS = [
  { key: 'violet', main: '#6C63FF', dark: '#4B42D6', label: 'Violet' },
  { key: 'mint', main: '#2BB59A', dark: '#1B7563', label: 'Mint' },
  { key: 'lemon', main: '#F2C230', dark: '#7A5C00', label: 'Lemon' },
  { key: 'coral', main: '#FF7A59', dark: '#B33E20', label: 'Coral' },
];

export const DEFAULT_ACCENT_KEY = 'violet';

/** 사이트 공통 기본 색상 (포인트 컬러와 무관하게 고정) */
const BASE_COLORS = {
  background: '#F7F6F2',
  paper: '#FFFFFF',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  divider: '#E4E2DC',
  subAccent: '#FFB4A2',
};

const FONT_SANS = '"SUIT Variable", "SUIT", "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const FONT_DISPLAY = `"Outfit", ${FONT_SANS}`;
const FONT_MONO = '"JetBrains Mono", ui-monospace, Consolas, monospace';

/**
 * 포인트 컬러 key를 받아 MUI 테마를 생성한다.
 * @param {string} accentKey - ACCENT_COLORS의 key [Optional, 기본값: DEFAULT_ACCENT_KEY]
 * @returns {object} MUI theme
 */
export function createAppTheme(accentKey = DEFAULT_ACCENT_KEY) {
  const accent = ACCENT_COLORS.find((color) => color.key === accentKey) ?? ACCENT_COLORS[0];

  return createTheme({
    palette: {
      mode: 'light',
      primary: { main: accent.main, dark: accent.dark },
      secondary: { main: BASE_COLORS.subAccent },
      background: { default: BASE_COLORS.background, paper: BASE_COLORS.paper },
      text: { primary: BASE_COLORS.textPrimary, secondary: BASE_COLORS.textSecondary },
      divider: BASE_COLORS.divider,
    },
    typography: {
      fontFamily: FONT_SANS,
      h1: { fontFamily: FONT_DISPLAY, fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em' },
      h2: { fontFamily: FONT_DISPLAY, fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em' },
      h3: { fontFamily: FONT_DISPLAY, fontWeight: 600, lineHeight: 1.25 },
      h4: { fontFamily: FONT_DISPLAY, fontWeight: 600, lineHeight: 1.3 },
      overline: { fontFamily: FONT_MONO, fontWeight: 500, letterSpacing: '0.12em', lineHeight: 1.6 },
      body1: { lineHeight: 1.6 },
      body2: { lineHeight: 1.6 },
      button: { fontFamily: FONT_DISPLAY, fontWeight: 600, textTransform: 'none' },
    },
    shape: { borderRadius: 12 },
    spacing: 8,
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 999, paddingInline: 24 } },
      },
    },
  });
}

export const FONTS = { sans: FONT_SANS, display: FONT_DISPLAY, mono: FONT_MONO };
