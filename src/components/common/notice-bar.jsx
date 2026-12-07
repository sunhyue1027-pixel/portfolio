import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const MESSAGES = [
  'NEW · MO:ON 스케줄 관리 서비스 배포 완료',
  'Frontend Developer 서은 · 신입 포지션 지원 중',
  'Make Your Own · Playground에서 버튼을 직접 조립해 보세요',
];

/**
 * NoticeBar 컴포넌트
 * 페이지 맨 위 브라운 띠. 공지 문구가 오른쪽에서 왼쪽으로 천천히 흐른다.
 * 모션 줄이기 설정을 켠 사용자에게는 흐르지 않고 멈춰 있다.
 *
 * Example usage:
 * <NoticeBar />
 */
function NoticeBar() {
  /** 끊김 없이 이어지도록 같은 문구를 두 번 이어 붙이고, 두 번째 묶음은 스크린리더에서 숨긴다. */
  const renderGroup = (isDuplicate) => (
    <Box
      aria-hidden={ isDuplicate || undefined }
      sx={ { display: 'flex', flexShrink: 0 } }
    >
      { MESSAGES.map((message) => (
        <Box component="span" key={ message } sx={ { px: 4, whiteSpace: 'nowrap' } }>
          { message }
          <Box component="span" aria-hidden="true" sx={ { pl: 8, color: 'pastel.yellow' } }>✦</Box>
        </Box>
      )) }
    </Box>
  );

  return (
    <Box
      role="region"
      aria-label="공지"
      sx={ {
        bgcolor: 'pastel.coconut',
        color: 'pastel.cream',
        fontSize: '0.8rem',
        fontWeight: 500,
        py: 1,
        overflow: 'hidden',
      } }
    >
      <Box
        sx={ {
          display: 'flex',
          width: 'max-content',
          animation: `${marquee} 40s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        } }
      >
        { renderGroup(false) }
        { renderGroup(true) }
      </Box>
    </Box>
  );
}

export default NoticeBar;
