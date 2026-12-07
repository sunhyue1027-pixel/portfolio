import { createTheme } from '@mui/material/styles';

/**
 * 컬러 조합
 * - 메인: Sky Blue #A5D8F3
 * - 파스텔 옐로 · 파스텔 핑크 (레퍼런스 팔레트의 Soft Daisy · Dusty Coral을 더 맑게 조정)
 * - 브라운: Coconut Shell #3B2414 (레퍼런스 팔레트)
 * - light: 옅은 배경용 / dark: 밝은 배경 위 글자용 (명도 대비 4.5:1 이상)
 * sx에서는 'pastel.sky', 'pastel.coconut'처럼 사용한다.
 */
export const COLORS = {
  sky: '#A5D8F3',
  skyLight: '#E6F4FC',
  skyDark: '#2B6788',
  yellow: '#FFE7A3',
  yellowLight: '#FFF6DA',
  yellowDark: '#7A5A00',
  pink: '#F7BFCD',
  pinkDark: '#A63E5E',
  coconut: '#3B2414',
  cream: '#FBF5EF',
  paper: '#FFFCF8',
  textSecondary: '#7A5E50',
  divider: '#EADFD3',
};

const FONT_SANS = '"SUIT Variable", "SUIT", "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const FONT_DISPLAY = `"Outfit", ${FONT_SANS}`;
const FONT_MONO = '"JetBrains Mono", ui-monospace, Consolas, monospace';

const theme = createTheme({
  palette: {
    mode: 'light',
    /** 파스텔 배경 위에는 흰 글자 대신 Coconut Shell 브라운 글자를 쓴다. */
    primary: { main: COLORS.sky, light: COLORS.skyLight, dark: COLORS.skyDark, contrastText: COLORS.coconut },
    secondary: { main: COLORS.pink, dark: COLORS.pinkDark, contrastText: COLORS.coconut },
    pastel: COLORS,
    background: { default: COLORS.cream, paper: COLORS.paper },
    text: { primary: COLORS.coconut, secondary: COLORS.textSecondary },
    divider: COLORS.divider,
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
        /** 파스텔 테두리·글자는 대비가 약해서, outlined/text 버튼은 진한 하늘색을 쓴다. */
        {
          props: { variant: 'outlined', color: 'primary' },
          style: { color: COLORS.skyDark, borderColor: COLORS.sky, '&:hover': { borderColor: COLORS.skyDark, backgroundColor: COLORS.skyLight } },
        },
        {
          props: { variant: 'text', color: 'primary' },
          style: { color: COLORS.skyDark, '&:hover': { backgroundColor: COLORS.skyLight } },
        },
      ],
    },
  },
});

export const FONTS = { sans: FONT_SANS, display: FONT_DISPLAY, mono: FONT_MONO };

export default theme;
