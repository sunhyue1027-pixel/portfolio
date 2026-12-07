import Box from '@mui/material/Box';

import HomePage from './pages/home-page.jsx';

/**
 * App 컴포넌트
 * 원페이지 포트폴리오이므로 라우터 없이 HomePage만 렌더링한다.
 * 섹션이 세로로 이어지는 구조라 세로 중앙정렬 대신 가로 폭 전체 + 세로 흐름으로 배치하고,
 * 가로 중앙정렬은 각 섹션의 Container(maxWidth="lg")가 담당한다.
 */
function App() {
  return (
    <Box sx={ { width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' } }>
      <HomePage />
    </Box>
  );
}

export default App;
