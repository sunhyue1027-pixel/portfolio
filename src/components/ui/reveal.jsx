import Box from '@mui/material/Box';

import useInView from '../../hooks/use-in-view.js';

/**
 * Reveal 컴포넌트
 * 스크롤해서 화면에 들어오면 아래에서 위로 부드럽게 나타난다.
 * 모션 줄이기 설정을 켠 사용자에게는 이동 없이 바로 보인다.
 *
 * Props:
 * @param {number} delay - 나타나기 전 지연 시간(ms) [Optional, 기본값: 0]
 * @param {object} sx - 추가 스타일 [Optional]
 * @param {node} children - 나타낼 내용 [Required]
 *
 * Example usage:
 * <Reveal delay={ 100 }><ProjectCard /></Reveal>
 */
function Reveal({ delay = 0, sx, children }) {
  const [ref, isInView] = useInView();

  return (
    <Box
      ref={ ref }
      sx={ {
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'none' : 'translateY(24px)',
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        '@media (prefers-reduced-motion: reduce)': { transform: 'none', transition: 'none', opacity: 1 },
        ...sx,
      } }
    >
      { children }
    </Box>
  );
}

export default Reveal;
