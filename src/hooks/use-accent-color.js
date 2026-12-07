import { useContext } from 'react';

import AccentContext from '../utils/accent-context.js';

/**
 * 현재 포인트 컬러와 변경 함수를 가져오는 훅
 * AccentThemeProvider 안에서만 사용할 수 있다.
 *
 * Example usage:
 * const { accentKey, setAccentKey } = useAccentColor();
 */
function useAccentColor() {
  const context = useContext(AccentContext);

  if (!context) {
    throw new Error('useAccentColor는 AccentThemeProvider 안에서 사용해야 합니다.');
  }

  return context;
}

export default useAccentColor;
