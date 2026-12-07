import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/** 렌더링 중 Date를 호출하지 않도록 모듈 로드 시 한 번만 계산 */
const CURRENT_YEAR = new Date().getFullYear();

/**
 * Footer 컴포넌트
 * 페이지 하단 저작권 표시
 *
 * Props:
 * @param {string} ownerName - 저작권자 이름 [Optional, 기본값: '[이름]']
 *
 * Example usage:
 * <Footer ownerName="홍길동" />
 */
function Footer({ ownerName = '[이름]' }) {
  return (
    <Box component="footer" sx={ { borderTop: 1, borderColor: 'divider', py: 4 } }>
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Typography variant="body2" color="text.secondary">
          © { CURRENT_YEAR } { ownerName }. Built block by block with React & MUI.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
