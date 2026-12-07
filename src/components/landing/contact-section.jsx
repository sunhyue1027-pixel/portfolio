import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import DescriptionIcon from '@mui/icons-material/Description';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

import Reveal from '../ui/reveal.jsx';
import PROFILE from '../../utils/profile.js';

/**
 * ContactSection 컴포넌트
 * 옅은 포인트 컬러 배경의 마지막 CTA. 설정된 연락 수단(이메일, 이력서, GitHub)만 버튼으로 표시한다.
 *
 * Example usage:
 * <ContactSection />
 */
function ContactSection() {
  return (
    <Box
      component="section"
      id="contact"
      sx={ { width: '100%', bgcolor: 'primary.light', color: 'text.primary', py: { xs: 12, md: 16 } } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Reveal>
          <Typography variant="overline" component="p" sx={ { color: 'primary.dark', mb: 2 } }>
            05 / Contact
          </Typography>
          <Typography variant="h2" sx={ { fontSize: { xs: '2.4rem', md: '4rem' }, mb: 3 } }>
            Let&apos;s build together
            <Box component="span" sx={ { color: 'primary.dark' } }>.</Box>
          </Typography>
          <Typography variant="body1" sx={ { fontSize: { xs: '1.05rem', md: '1.2rem' }, color: 'text.secondary', maxWidth: 560, mb: 5 } }>
            함께 쌓아 올릴 다음 블록을 찾고 있습니다. 프로젝트나 채용 관련 이야기라면 언제든 편하게 연락 주세요.
          </Typography>

          <Box sx={ { display: 'flex', flexWrap: 'wrap', gap: 1.5 } }>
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
            >
              GitHub에서 보기
            </Button>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}

export default ContactSection;
