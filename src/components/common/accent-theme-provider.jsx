import { useEffect, useMemo, useState } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';

import { ACCENT_COLORS, DEFAULT_ACCENT_KEY, createAppTheme } from '../../theme.js';
import AccentContext from '../../utils/accent-context.js';

const STORAGE_KEY = 'portfolio-accent';

/** 저장된 포인트 컬러 key를 읽고, 없거나 잘못된 값이면 기본값을 돌려준다. */
function readSavedAccentKey() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return ACCENT_COLORS.some((color) => color.key === saved) ? saved : DEFAULT_ACCENT_KEY;
  } catch {
    return DEFAULT_ACCENT_KEY;
  }
}

/**
 * AccentThemeProvider 컴포넌트
 * 포인트 컬러 상태를 관리하고, 그 색으로 만든 MUI 테마를 하위 컴포넌트에 적용한다.
 * 선택한 색은 localStorage에 저장되어 다시 방문해도 유지된다.
 *
 * Props:
 * @param {node} children - 테마를 적용할 하위 요소 [Required]
 *
 * Example usage:
 * <AccentThemeProvider><App /></AccentThemeProvider>
 */
function AccentThemeProvider({ children }) {
  const [accentKey, setAccentKey] = useState(readSavedAccentKey);

  const theme = useMemo(() => createAppTheme(accentKey), [accentKey]);
  const contextValue = useMemo(() => ({ accentKey, setAccentKey }), [accentKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, accentKey);
    } catch {
      /** 저장소를 쓸 수 없는 환경(시크릿 모드 등)에서는 저장을 건너뛴다. */
    }
  }, [accentKey]);

  return (
    <AccentContext.Provider value={ contextValue }>
      <ThemeProvider theme={ theme }>
        <CssBaseline />
        { children }
      </ThemeProvider>
    </AccentContext.Provider>
  );
}

export default AccentThemeProvider;
