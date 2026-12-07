import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/** 배너 배경색별 글자·버튼 색 */
const TONES = {
  sky: { bgcolor: 'pastel.sky', color: 'text.primary', buttonBg: 'pastel.coconut', buttonColor: 'pastel.cream' },
  yellow: { bgcolor: 'pastel.yellow', color: 'text.primary', buttonBg: 'pastel.coconut', buttonColor: 'pastel.cream' },
  coconut: { bgcolor: 'pastel.coconut', color: 'pastel.cream', buttonBg: 'pastel.sky', buttonColor: 'text.primary' },
};

/**
 * HeroSlide 컴포넌트
 * 배너 슬라이드 한 장. 왼쪽에 문구와 버튼, 오른쪽에 그래픽을 둔다.
 *
 * Props:
 * @param {object} slide - 슬라이드 데이터 (tone, eyebrow, titleLines, description, cta) [Required]
 * @param {node} visual - 오른쪽에 들어갈 그래픽 [Required]
 * @param {boolean} isActive - 현재 보이는 슬라이드인지 여부 [Required]
 *
 * Example usage:
 * <HeroSlide slide={ SLIDES[0] } visual={ <HeroBlocks /> } isActive />
 */
function HeroSlide({ slide, visual, isActive }) {
  const tone = TONES[slide.tone];
  const { cta } = slide;

  return (
    <Box
      role="group"
      aria-roledescription="slide"
      aria-label={ slide.ariaLabel }
      aria-hidden={ !isActive }
      sx={ {
        gridArea: '1 / 1',
        bgcolor: tone.bgcolor,
        color: tone.color,
        borderRadius: { xs: 4, md: 6 },
        px: { xs: 3, sm: 5, md: 8 },
        py: { xs: 5, md: 8 },
        opacity: isActive ? 1 : 0,
        visibility: isActive ? 'visible' : 'hidden',
        transition: 'opacity 0.7s ease, visibility 0.7s ease',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      } }
    >
      <Grid container spacing={ { xs: 4, md: 6 } } sx={ { alignItems: 'center', height: '100%' } }>
        <Grid size={ { xs: 12, md: 6 } }>
          <Typography variant="overline" component="p" sx={ { mb: 2, fontSize: '0.8rem', opacity: 0.85 } }>
            { slide.eyebrow }
          </Typography>
          <Typography variant="h1" component={ slide.isMainHeading ? 'h1' : 'h2' } sx={ { fontSize: { xs: '2.4rem', sm: '3rem', md: '3.8rem' }, mb: 2.5 } }>
            { slide.titleLines.map((line) => (
              <Box component="span" key={ line } sx={ { display: 'block' } }>{ line }</Box>
            )) }
          </Typography>
          <Typography variant="body1" sx={ { fontSize: { xs: '1rem', md: '1.15rem' }, maxWidth: 440, mb: 4, opacity: 0.85 } }>
            { slide.description }
          </Typography>
          <Button
            size="large"
            href={ cta.href }
            target={ cta.isExternal ? '_blank' : undefined }
            rel={ cta.isExternal ? 'noopener noreferrer' : undefined }
            endIcon={ <ArrowForwardIcon /> }
            tabIndex={ isActive ? 0 : -1 }
            sx={ {
              bgcolor: tone.buttonBg,
              color: tone.buttonColor,
              px: 3.5,
              '&:hover': { bgcolor: tone.buttonBg, opacity: 0.88 },
            } }
          >
            { cta.label }
          </Button>
        </Grid>
        <Grid size={ { xs: 12, md: 6 } }>
          { visual }
        </Grid>
      </Grid>
    </Box>
  );
}

export default HeroSlide;
