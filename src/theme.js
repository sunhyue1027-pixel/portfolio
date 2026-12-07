import { createTheme } from '@mui/material/styles';

/**
 * 컬러 조합 기준
 * - 메인: Sky Blue #A5D8F3
 * - 레퍼런스 팔레트 (studio treize "Soft Pastel Summer"):
 *   Soft Daisy #F4E1A7 · Coconut Shell #3B2414 · Dusty Coral #DAA095 · Pink Sand #E7CCC5
 */

/**
 * 컬러칩으로 바꿀 수 있는 포인트 컬러 목록
 * - key: 저장·식별용 이름
 * - main: 포인트 컬러 (블록, 버튼 배경)
 * - light: 아주 옅은 배경용 색
 * - dark: 밝은 배경 위 글자용 진한 색 (명도 대비 4.5:1 이상 확보)
 * - label: 화면 표시용 이름
 */
export const ACCENT_COLORS = [
  { key: 'sky', main: '#A5D8F3', light: '#E6F4FC', dark: '#2B6788', label: 'Sky Blue' },
  { key: 'daisy', main: '#F4E1A7', light: '#FCF5DE', dark: '#7A5A12', label: 'Soft Daisy' },
  { key: 'coral', main: '#DAA095', light: '#F7E8E4', dark: '#A2483A', label: 'Dusty Coral' },
  { key: 'sand', main: '#E7CCC5', light: '#F8EEEB', dark: '#9A5A4E', label: 'Pink Sand' },
];

export const DEFAULT_ACCENT_KEY = 'sky';

/** 사이트 공통 기본 색상 (크림 베이스 + Coconut Shell 글자) */
const BASE_COLORS = {
  background: '#FBF5EF',
  paper: '#FFFCF8',
  textPrimary: '#3B2414',
  textSecondary: '#7A5E50',
  divider: '#EEDFD8',
};

/** 포인트 컬러와 함께 쓰는 보조 색상 (sx에서 'pastel.coral'처럼 사용) */
const PASTEL_COLORS = {
  sky: '#A5D8F3',
  yellow: '#F4E1A7',
  yellowLight: '#FCF5DE',
  coral: '#DAA095',
  sand: '#E7CCC5',
  sandLight: '#F8EEEB',
  coconut: '#3B2414',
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
      /** 파스텔 배경 위에는 흰 글자 대신 Coconut Shell 글자를 쓴다. */
      primary: { main: accent.main, light: accent.light, dark: accent.dark, contrastText: BASE_COLORS.textPrimary },
      secondary: { main: PASTEL_COLORS.coral, light: PASTEL_COLORS.sand, contrastText: BASE_COLORS.textPrimary },
      pastel: PASTEL_COLORS,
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
        variants: [
          /** 파스텔 테두리·글자는 대비가 약해서, outlined/text 버튼은 진한 포인트 색을 쓴다. */
          {
            props: { variant: 'outlined', color: 'primary' },
            style: { color: accent.dark, borderColor: accent.main, '&:hover': { borderColor: accent.dark, backgroundColor: accent.light } },
          },
          {
            props: { variant: 'text', color: 'primary' },
            style: { color: accent.dark, '&:hover': { backgroundColor: accent.light } },
          },
        ],
      },
    },
  });
}

export const FONTS = { sans: FONT_SANS, display: FONT_DISPLAY, mono: FONT_MONO };
