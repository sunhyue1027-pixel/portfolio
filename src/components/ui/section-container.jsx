import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

/**
 * SectionContainer 컴포넌트
 * 모든 섹션이 같은 여백·폭·제목 스타일을 갖도록 감싸는 공통 틀
 *
 * Props:
 * @param {string} id - 스크롤 이동용 앵커 id [Required]
 * @param {string} eyebrow - 제목 위 작은 라벨 (예: '01 / About') [Optional]
 * @param {string} title - 섹션 제목 [Optional]
 * @param {node} children - 섹션 본문 [Optional]
 *
 * Example usage:
 * <SectionContainer id="about" eyebrow="01 / About" title="About Me">...</SectionContainer>
 */
function SectionContainer({ id, eyebrow, title, children }) {
  return (
    <Box
      component="section"
      id={ id }
      sx={ {
        width: '100%',
        py: { xs: 10, md: 15 },
        scrollMarginTop: { xs: 56, md: 64 },
      } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        { eyebrow && (
          <Typography variant="overline" component="p" sx={ { mb: 1, color: 'primary.dark' } }>
            { eyebrow }
          </Typography>
        ) }
        { title && (
          <Typography variant="h2" sx={ { fontSize: { xs: '2rem', md: '3rem' }, mb: { xs: 3, md: 5 } } }>
            { title }
          </Typography>
        ) }
        { children }
      </Container>
    </Box>
  );
}

export default SectionContainer;
