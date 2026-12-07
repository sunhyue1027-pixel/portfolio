import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import DescriptionIcon from '@mui/icons-material/Description';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';

import Reveal from '../ui/reveal.jsx';
import PROFILE from '../../utils/profile.js';

const OUTLINED_ON_BROWN = {
  color: 'pastel.cream',
  borderColor: 'rgba(251, 245, 239, 0.5)',
  '&:hover': { borderColor: 'pastel.cream', bgcolor: 'rgba(251, 245, 239, 0.08)' },
};

/** 브라운 배경 위 장식 점 (하늘·노랑·핑크) */
const DOT_COLORS = ['pastel.sky', 'pastel.yellow', 'pastel.pink'];

/**
 * ContactSection 컴포넌트
 * 쇼핑몰 'Be Part of the Fun' 섹션처럼 브라운 배경에 연락 CTA를 모은 마지막 섹션.
 * 설정된 연락 수단(이메일, 이력서, GitHub)만 버튼으로 표시한다.
 *
 * Example usage:
 * <ContactSection />
 */
function ContactSection() {
  return (
    <Box component="section" id="contact" sx={ { width: '100%', px: { xs: 2, md: 3 }, pb: { xs: 8, md: 12 }, scrollMarginTop: { xs: 56, md: 72 } } }>
      <Container
        maxWidth="lg"
        sx={ {
          bgcolor: 'pastel.coconut',
          color: 'pastel.cream',
          borderRadius: { xs: 5, md: 8 },
          py: { xs: 8, md: 12 },
          px: { xs: 3, md: 6 },
          textAlign: 'center',
        } }
      >
        <Reveal>
          <Box aria-hidden="true" sx={ { display: 'flex', justifyContent: 'center', gap: 1, mb: 3 } }>
            { DOT_COLORS.map((color) => (
              <Box key={ color } sx={ { width: 18, height: 18, borderRadius: '50%', bgcolor: color } } />
            )) }
          </Box>
          <Typography variant="overline" component="p" sx={ { color: 'pastel.yellow', mb: 1.5 } }>
            BE PART OF THE BUILD
          </Typography>
          <Typography variant="h2" sx={ { fontSize: { xs: '2.2rem', md: '3.6rem' }, mb: 2.5 } }>
            Let&apos;s build together.
          </Typography>
          <Typography variant="body1" sx={ { fontSize: { xs: '1rem', md: '1.15rem' }, opacity: 0.85, maxWidth: 560, mx: 'auto', mb: 5 } }>
            함께 쌓아 올릴 다음 블록을 찾고 있습니다. 프로젝트나 채용 관련 이야기라면 언제든 편하게 연락 주세요.
          </Typography>

          <Box sx={ { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 } }>
            { PROFILE.email && (
              <Button variant="contained" size="large" href={ `mailto:${PROFILE.email}` } startIcon={ <EmailOutlinedIcon /> }>
                { PROFILE.email }
              </Button>
            ) }
            { PROFILE.resumeUrl && (
              <Button
                variant="outlined"
                size="large"
                href={ PROFILE.resumeUrl }
                target="_blank"
                rel="noopener noreferrer"
                startIcon={ <DescriptionIcon /> }
                sx={ OUTLINED_ON_BROWN }
              >
                이력서 PDF
              </Button>
            ) }
            <Button
              variant={ PROFILE.email ? 'outlined' : 'contained' }
              size="large"
              href={ PROFILE.githubUrl }
              target="_blank"
              rel="noopener noreferrer"
              startIcon={ <GitHubIcon /> }
              sx={ PROFILE.email ? OUTLINED_ON_BROWN : undefined }
            >
              Follow on GitHub
            </Button>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

export default ContactSection;
