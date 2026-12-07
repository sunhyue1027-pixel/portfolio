import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

import PROFILE from '../../utils/profile.js';

/** 렌더링 중 Date를 호출하지 않도록 모듈 로드 시 한 번만 계산 */
const CURRENT_YEAR = new Date().getFullYear();

const COLUMN_TITLE_STYLE = {
  fontFamily: 'overline.fontFamily',
  fontSize: '0.75rem',
  letterSpacing: '0.12em',
  color: 'text.primary',
  fontWeight: 600,
  mb: 1.5,
};

const INFO_TEXT_STYLE = { fontSize: '0.9rem', color: 'text.secondary', lineHeight: 1.9 };

const LINK_STYLE = { color: 'inherit', textUnderlineOffset: 3, '&:hover': { color: 'text.primary' } };

/**
 * Footer 컴포넌트
 * 쇼핑몰 하단 정보 영역처럼 브랜드, 연락처, 사이트 정보를 열로 나눠 보여준다.
 *
 * Props:
 * @param {string} ownerName - 저작권자 이름 [Optional, 기본값: 'block.dev']
 *
 * Example usage:
 * <Footer ownerName="서은" />
 */
function Footer({ ownerName = 'block.dev' }) {
  return (
    <Box component="footer" sx={ { borderTop: 1, borderColor: 'divider', pt: { xs: 6, md: 8 }, pb: 4 } }>
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Grid container spacing={ { xs: 4, md: 6 } }>
          <Grid size={ { xs: 12, md: 5 } }>
            <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 800, fontSize: '1.6rem' } }>
              { PROFILE.logoText }
              <Box component="span" sx={ { color: 'pastel.skyDark' } }>.</Box>
            </Box>
            <Box sx={ { ...INFO_TEXT_STYLE, mt: 1 } }>Let&apos;s build, block by block.</Box>
          </Grid>

          <Grid size={ { xs: 6, md: 3 } }>
            <Box sx={ COLUMN_TITLE_STYLE }>CONTACT</Box>
            <Box sx={ INFO_TEXT_STYLE }>
              { PROFILE.name && <Box>{ PROFILE.name } · { PROFILE.role }</Box> }
              { PROFILE.email && (
                <Box>
                  <Box component="a" href={ `mailto:${PROFILE.email}` } sx={ LINK_STYLE }>{ PROFILE.email }</Box>
                </Box>
              ) }
              <Box>
                <Box component="a" href={ PROFILE.githubUrl } target="_blank" rel="noopener noreferrer" sx={ LINK_STYLE }>
                  GitHub
                </Box>
              </Box>
            </Box>
          </Grid>

          <Grid size={ { xs: 6, md: 4 } }>
            <Box sx={ COLUMN_TITLE_STYLE }>SITE INFO</Box>
            <Box sx={ INFO_TEXT_STYLE }>
              <Box>Built with React · MUI · Vite</Box>
              <Box>Hosted on GitHub Pages</Box>
              <Box>Deployed by GitHub Actions</Box>
            </Box>
          </Grid>
        </Grid>

        <Box sx={ { borderTop: 1, borderColor: 'divider', mt: { xs: 5, md: 6 }, pt: 3, fontSize: '0.8rem', color: 'text.secondary' } }>
          © { CURRENT_YEAR } { ownerName }. All rights reserved.
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
