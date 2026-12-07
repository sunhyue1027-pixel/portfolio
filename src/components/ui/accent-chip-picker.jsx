import Box from '@mui/material/Box';

import useAccentColor from '../../hooks/use-accent-color.js';
import { ACCENT_COLORS } from '../../theme.js';

/**
 * AccentChipPicker 컴포넌트
 * 컬러칩을 누르면 사이트 전체의 포인트 컬러가 바뀐다.
 *
 * Example usage:
 * <AccentChipPicker />
 */
function AccentChipPicker() {
  const { accentKey, setAccentKey } = useAccentColor();

  return (
    <Box sx={ { display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' } }>
      <Box
        component="span"
        id="accent-picker-label"
        sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.8rem', color: 'text.secondary' } }
      >
        Pick your color →
      </Box>
      <Box role="radiogroup" aria-labelledby="accent-picker-label" sx={ { display: 'flex', gap: 1.5 } }>
        { ACCENT_COLORS.map((color) => {
          const isSelected = color.key === accentKey;

          return (
            <Box
              key={ color.key }
              component="button"
              type="button"
              role="radio"
              aria-checked={ isSelected }
              aria-label={ color.label }
              title={ color.label }
              onClick={ () => setAccentKey(color.key) }
              sx={ {
                width: 32,
                height: 32,
                p: 0,
                borderRadius: '50%',
                border: '3px solid',
                borderColor: isSelected ? 'background.paper' : 'transparent',
                bgcolor: color.main,
                boxShadow: isSelected ? `0 0 0 2px ${color.dark}` : 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                '&:hover': { transform: 'scale(1.12)' },
                '&:focus-visible': { outline: '2px solid', outlineColor: 'text.primary', outlineOffset: 3 },
              } }
            />
          );
        }) }
      </Box>
    </Box>
  );
}

export default AccentChipPicker;
