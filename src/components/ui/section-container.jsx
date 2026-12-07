import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/**
 * SectionContainer 컴포넌트
 * 쇼핑몰 섹션처럼 가운데 정렬된 영문 제목과 한글 부제목을 가진 공통 틀
 *
 * Props:
 * @param {string} id - 스크롤 이동용 앵커 id [Required]
 * @param {string} title - 섹션 제목 (영문) [Optional]
 * @param {string} subtitle - 제목 아래 한글 설명 [Optional]
 * @param {object} sx - 섹션 바깥 상자 추가 스타일 (배경색 등) [Optional]
 * @param {node} children - 섹션 본문 [Optional]
 *
 * Example usage:
 * <SectionContainer id="skills" title="Skill Set" subtitle="근거로 보여드려요">...</SectionContainer>
 */
function SectionContainer({ id, title, subtitle, sx, children }) {
  return (
    <Box
      component="section"
      id={ id }
      sx={ {
        width: '100%',
        py: { xs: 8, md: 12 },
        scrollMarginTop: { xs: 56, md: 72 },
        ...sx,
      } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        { title && (
          <Box sx={ { textAlign: 'center', mb: { xs: 4, md: 6 } } }>
            <Typography variant="h2" sx={ { fontSize: { xs: '1.9rem', md: '2.6rem' } } }>
              { title }
            </Typography>
            { subtitle && (
              <Typography variant="body1" color="text.secondary" sx={ { mt: 1, fontSize: { xs: '0.95rem', md: '1.05rem' } } }>
                { subtitle }
              </Typography>
            ) }
          </Box>
        ) }
        { children }
      </Container>
    </Box>
  );
}

export default SectionContainer;
