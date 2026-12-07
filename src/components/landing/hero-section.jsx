import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import DescriptionIcon from '@mui/icons-material/Description';
import GitHubIcon from '@mui/icons-material/GitHub';

import AccentChipPicker from '../ui/accent-chip-picker.jsx';
import HeroBlocks from '../ui/hero-blocks.jsx';
import PROFILE from '../../utils/profile.js';

/**
 * HeroSection 컴포넌트
 * 첫 화면: 헤드라인, 소개 한 줄, CTA 버튼, 컬러칩, 블록 조립 그래픽
 *
 * Example usage:
 * <HeroSection />
 */
function HeroSection() {
  const intro = PROFILE.name
    ? `작은 컴포넌트로 즐거운 화면을 조립하는 ${PROFILE.role} ${PROFILE.name}입니다.`
    : `작은 컴포넌트로 즐거운 화면을 조립하는 ${PROFILE.role}입니다.`;

  return (
    <Box
      component="section"
      id="hero"
      sx={ {
        width: '100%',
        minHeight: { md: 'calc(100vh - 64px)' },
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 10 },
      } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Grid container spacing={ { xs: 6, md: 8 } } sx={ { alignItems: 'center' } }>
          <Grid size={ { xs: 12, md: 7 } }>
            <Typography variant="overline" component="p" sx={ { color: 'primary.dark', mb: 2 } }>
              Frontend Developer Portfolio
            </Typography>
            <Typography
              variant="h1"
              sx={ { fontSize: { xs: '2.6rem', sm: '3.4rem', md: '4.4rem' }, mb: 3 } }
            >
              I build interfaces,
              <br />
              { /* 파스텔 글자는 잘 안 보여서, 글자는 진하게 두고 형광펜처럼 파스텔 밑줄을 깐다. */ }
              <Box
                component="span"
                sx={ (theme) => ({
                  backgroundImage: `linear-gradient(transparent 58%, ${theme.palette.primary.main} 58%, ${theme.palette.primary.main} 92%, transparent 92%)`,
                  px: 0.5,
                  mx: -0.5,
                }) }
              >
                block by block.
              </Box>
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={ { fontSize: { xs: '1.05rem', md: '1.2rem' }, maxWidth: 520, mb: 4 } }
            >
              { intro } 디자인 시스템부터 배포 자동화까지, AI와 함께 한 블록씩 쌓아 올립니다.
            </Typography>

            <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 5 } }>
              <Button variant="contained" size="large" href="#projects" endIcon={ <ArrowDownwardIcon /> }>
                프로젝트 보기
              </Button>
              { PROFILE.resumeUrl ? (
                <Button
                  variant="outlined"
                  size="large"
                  href={ PROFILE.resumeUrl }
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={ <DescriptionIcon /> }
                >
                  이력서 PDF
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  size="large"
                  href={ PROFILE.githubUrl }
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={ <GitHubIcon /> }
                >
                  GitHub
                </Button>
              ) }
            </Box>

            <AccentChipPicker />
          </Grid>
          <Grid size={ { xs: 12, md: 5 } }>
            <HeroBlocks />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default HeroSection;
