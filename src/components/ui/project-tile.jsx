import Box from '@mui/material/Box';

/** 썸네일 배경색별 글자색 */
const THUMB_STYLES = {
  sky: { bgcolor: 'pastel.sky', color: 'text.primary' },
  yellow: { bgcolor: 'pastel.yellow', color: 'text.primary' },
  pink: { bgcolor: 'pastel.pink', color: 'text.primary' },
  coconut: { bgcolor: 'pastel.coconut', color: 'pastel.cream' },
};

/**
 * ProjectTile 컴포넌트
 * 쇼핑몰 상품 카드처럼 정사각형 썸네일, 배지, 이름, 요약, 기술 태그를 보여준다.
 * 카드 전체를 누르면 상세 창이 열린다 (제목 버튼이 카드 전체를 덮는 방식).
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 (utils/projects.js 형식) [Required]
 * @param {function} onOpen - 카드를 눌렀을 때 실행할 함수 [Required]
 *
 * Example usage:
 * <ProjectTile project={ PROJECTS[0] } onOpen={ handleOpen } />
 */
function ProjectTile({ project, onOpen }) {
  const thumbStyle = THUMB_STYLES[project.thumb] ?? THUMB_STYLES.sky;

  return (
    <Box
      component="article"
      sx={ {
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        '&:hover .project-thumb-mark, &:focus-within .project-thumb-mark': { transform: 'scale(1.08)' },
      } }
    >
      { /* 썸네일 */ }
      <Box
        sx={ {
          ...thumbStyle,
          position: 'relative',
          aspectRatio: '1 / 1',
          borderRadius: 4,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        } }
      >
        <Box
          component="span"
          sx={ {
            position: 'absolute',
            top: 14,
            left: 14,
            bgcolor: project.thumb === 'coconut' ? 'pastel.yellow' : 'pastel.coconut',
            color: project.thumb === 'coconut' ? 'text.primary' : 'pastel.cream',
            fontFamily: 'overline.fontFamily',
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            borderRadius: 999,
            px: 1.25,
            py: 0.5,
          } }
        >
          { project.badge }
        </Box>
        { project.demoUrl && (
          <Box
            component="span"
            sx={ {
              position: 'absolute',
              top: 14,
              right: 14,
              bgcolor: 'background.paper',
              color: 'text.primary',
              fontFamily: 'overline.fontFamily',
              fontSize: '0.7rem',
              borderRadius: 999,
              px: 1.25,
              py: 0.5,
            } }
          >
            ● LIVE
          </Box>
        ) }
        <Box
          className="project-thumb-mark"
          aria-hidden="true"
          sx={ {
            fontFamily: 'h1.fontFamily',
            fontWeight: 800,
            fontSize: { xs: '3rem', md: '3.4rem' },
            letterSpacing: '-0.03em',
            transition: 'transform 0.4s ease',
            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          } }
        >
          { project.mark }
        </Box>
      </Box>

      { /* 정보 */ }
      <Box sx={ { pt: 2, display: 'flex', flexDirection: 'column', gap: 0.75, flex: 1 } }>
        <Box
          component="button"
          type="button"
          onClick={ () => onOpen(project) }
          sx={ {
            p: 0,
            border: 0,
            bgcolor: 'transparent',
            textAlign: 'left',
            cursor: 'pointer',
            color: 'text.primary',
            fontFamily: 'h1.fontFamily',
            fontWeight: 700,
            fontSize: '1.15rem',
            '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: 4 },
            '&:focus-visible': { outline: 'none' },
            '&:focus-visible::after': { outline: '2px solid', outlineColor: 'pastel.skyDark', outlineOffset: 4 },
          } }
        >
          { project.title }
        </Box>
        <Box
          sx={ {
            fontSize: '0.9rem',
            color: 'text.secondary',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          } }
        >
          { project.summary }
        </Box>
        <Box sx={ { mt: 'auto', pt: 1, fontSize: '0.85rem', fontWeight: 600 } }>
          { project.tags.join(' · ') }
        </Box>
      </Box>
    </Box>
  );
}

export default ProjectTile;
