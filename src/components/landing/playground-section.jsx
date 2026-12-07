import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import Slider from '@mui/material/Slider';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

import AccentChipPicker from '../ui/accent-chip-picker.jsx';
import CodeBlock from '../ui/code-block.jsx';
import SectionContainer from '../ui/section-container.jsx';
import buildButtonCode from '../../utils/build-button-code.js';

const VARIANTS = ['contained', 'outlined', 'text'];
const SIZES = ['small', 'medium', 'large'];

const CONTROL_LABEL_STYLE = {
  fontFamily: 'overline.fontFamily',
  fontSize: '0.75rem',
  letterSpacing: '0.08em',
  color: 'text.secondary',
  mb: 1,
};

/**
 * PlaygroundSection 컴포넌트
 * 방문자가 버튼을 직접 조립하고, 실시간 미리보기와 React 코드를 확인하는 놀이터
 *
 * Example usage:
 * <PlaygroundSection />
 */
function PlaygroundSection() {
  const [variant, setVariant] = useState('contained');
  const [size, setSize] = useState('large');
  const [radius, setRadius] = useState(999);
  const [hasIcon, setHasIcon] = useState(true);
  const [label, setLabel] = useState('Let\'s Play');

  const radiusValue = Math.min(radius, 40);
  const displayRadius = radius >= 40 ? 999 : radius;
  const code = buildButtonCode({ variant, size, radius: displayRadius, hasIcon, label });

  return (
    <SectionContainer id="playground" eyebrow="04 / Playground" title="Component Playground">
      <Typography variant="body1" color="text.secondary" sx={ { mb: { xs: 4, md: 5 }, maxWidth: 640 } }>
        직접 조립해 보세요. 옵션을 바꾸면 미리보기와 React 코드가 함께 바뀝니다.
      </Typography>

      <Grid container spacing={ { xs: 3, md: 4 } }>
        { /* 조립 패널 */ }
        <Grid size={ { xs: 12, md: 5 } }>
          <Box
            sx={ {
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              borderRadius: 4,
              p: { xs: 3, md: 4 },
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            } }
          >
            <Box>
              <Box id="pg-variant" sx={ CONTROL_LABEL_STYLE }>VARIANT</Box>
              <ToggleButtonGroup
                exclusive
                fullWidth
                size="small"
                aria-labelledby="pg-variant"
                value={ variant }
                onChange={ (event, next) => next && setVariant(next) }
              >
                { VARIANTS.map((item) => (
                  <ToggleButton key={ item } value={ item } sx={ { textTransform: 'none' } }>{ item }</ToggleButton>
                )) }
              </ToggleButtonGroup>
            </Box>

            <Box>
              <Box id="pg-size" sx={ CONTROL_LABEL_STYLE }>SIZE</Box>
              <ToggleButtonGroup
                exclusive
                fullWidth
                size="small"
                aria-labelledby="pg-size"
                value={ size }
                onChange={ (event, next) => next && setSize(next) }
              >
                { SIZES.map((item) => (
                  <ToggleButton key={ item } value={ item } sx={ { textTransform: 'none' } }>{ item }</ToggleButton>
                )) }
              </ToggleButtonGroup>
            </Box>

            <Box>
              <Box id="pg-radius" sx={ CONTROL_LABEL_STYLE }>
                RADIUS · { displayRadius === 999 ? 'pill' : `${displayRadius}px` }
              </Box>
              <Slider
                aria-labelledby="pg-radius"
                min={ 0 }
                max={ 40 }
                step={ 2 }
                value={ radiusValue }
                onChange={ (event, next) => setRadius(next) }
              />
            </Box>

            <TextField
              label="버튼 문구"
              size="small"
              value={ label }
              onChange={ (event) => setLabel(event.target.value.slice(0, 20)) }
            />

            <FormControlLabel
              control={ <Switch checked={ hasIcon } onChange={ (event) => setHasIcon(event.target.checked) } /> }
              label="아이콘 표시"
            />

            <Box>
              <Box sx={ CONTROL_LABEL_STYLE }>COLOR</Box>
              <AccentChipPicker />
            </Box>
          </Box>
        </Grid>

        { /* 미리보기 + 코드 */ }
        <Grid size={ { xs: 12, md: 7 } }>
          <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2, height: '100%' } }>
            <Box
              sx={ {
                flex: 1,
                minHeight: 220,
                borderRadius: 4,
                border: 2,
                borderStyle: 'dashed',
                borderColor: 'divider',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                p: 4,
                backgroundImage: 'radial-gradient(rgba(26, 26, 26, 0.08) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              } }
            >
              <Button
                variant={ variant }
                size={ size }
                startIcon={ hasIcon ? <AutoAwesomeIcon /> : null }
                sx={ { borderRadius: `${displayRadius}px` } }
              >
                { label.trim() || 'Button' }
              </Button>
            </Box>
            <CodeBlock code={ code } />
          </Box>
        </Grid>
      </Grid>
    </SectionContainer>
  );
}

export default PlaygroundSection;
