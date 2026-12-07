import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const dropIn = keyframes`
  from { opacity: 0; transform: translateY(-40px) rotate(-6deg); }
  to { opacity: 1; transform: none; }
`;

/**
 * 블록 목록 (하늘색 배너 위에 놓이므로 하늘색 블록은 쓰지 않는다)
 * - tone: coconut(브라운), yellow(파스텔 옐로), pink(파스텔 핑크), paper(흰색)
 * - label: 블록 위 코드 라벨
 * - span: 가로로 차지하는 칸 수
 */
const BLOCKS = [
  { tone: 'coconut', label: '<Hero />', span: 2 },
  { tone: 'pink', label: '', span: 1 },
  { tone: 'paper', label: '<Nav />', span: 1 },
  { tone: 'yellow', label: '<Card />', span: 1 },
  { tone: 'paper', label: '', span: 1 },
  { tone: 'coconut', label: '', span: 1 },
  { tone: 'pink', label: '<Modal />', span: 1 },
  { tone: 'paper', label: '<Button />', span: 2 },
  { tone: 'yellow', label: '<Grid />', span: 2 },
];

const TONE_STYLES = {
  coconut: { bgcolor: 'pastel.coconut', color: 'pastel.cream' },
  yellow: { bgcolor: 'pastel.yellow', color: 'text.primary' },
  pink: { bgcolor: 'pastel.pink', color: 'text.primary' },
  paper: { bgcolor: 'background.paper', color: 'text.primary' },
};

/**
 * HeroBlocks 컴포넌트
 * 컴포넌트 블록이 위에서 떨어지며 하나의 화면으로 조립되는 장식 그래픽
 *
 * Example usage:
 * <HeroBlocks />
 */
function HeroBlocks() {
  return (
    <Box
      aria-hidden="true"
      sx={ {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: { xs: 1, md: 1.5 },
        width: '100%',
        maxWidth: 420,
        mx: 'auto',
      } }
    >
      { BLOCKS.map((block, index) => (
        <Box
          key={ `${block.tone}-${index}` }
          sx={ {
            ...TONE_STYLES[block.tone],
            gridColumn: `span ${block.span}`,
            height: { xs: 56, md: 84 },
            borderRadius: 3,
            display: 'flex',
            alignItems: 'flex-end',
            p: 1.5,
            fontFamily: 'overline.fontFamily',
            fontSize: { xs: '0.7rem', md: '0.8rem' },
            animation: `${dropIn} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
            animationDelay: `${index * 90}ms`,
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          } }
        >
          { block.label }
        </Box>
      )) }
    </Box>
  );
}

export default HeroBlocks;
