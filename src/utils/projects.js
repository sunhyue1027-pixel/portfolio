/**
 * 프로젝트 목록 (문제 → 과정 → 결과 구조)
 * - badge: 썸네일 왼쪽 위 배지 문구
 * - mark: 썸네일에 크게 들어갈 글자
 * - thumb: 썸네일 배경색 (theme의 pastel 키: sky | yellow | pink | coconut)
 * - demoUrl / codeUrl: 빈 문자열이면 버튼을 숨긴다.
 */
const PROJECTS = [
  {
    id: 'moon',
    badge: 'NEW',
    mark: 'MO:ON',
    thumb: 'sky',
    title: 'MO:ON · 스케줄 관리',
    summary: '캘린더 기반 일정 관리에 약속 장소 주변 추천과 SNS 피드를 더한 모바일 중심 서비스',
    problem: '일정 관리, 약속 장소 검색, 근처 맛집·카페 탐색이 서로 다른 앱에 흩어져 있었습니다.',
    process: [
      'Supabase로 테이블 7개와 RLS 정책을 설계해 본인 데이터만 다루도록 구성',
      'OpenStreetMap Nominatim·Overpass API로 장소 검색과 반경 내 추천 구현 (서버 3곳 순차 시도)',
      'GitHub Pages 환경에 맞춰 HashRouter로 10개 화면 라우팅',
    ],
    result: '캘린더, 피드, 메모, 마이페이지까지 갖춘 서비스를 직접 배포',
    tags: ['React 19', 'Vite', 'Supabase', 'React Router'],
    demoUrl: 'https://sunhyue1027-pixel.github.io/mini_sns/',
    codeUrl: 'https://github.com/sunhyue1027-pixel/mini_sns',
  },
  {
    id: 'community',
    badge: 'BEST',
    mark: 'FIT',
    thumb: 'yellow',
    title: '운동 커뮤니티',
    summary: '근력운동, 유산소, 식단, 인바디, 컨디션 기록을 나누는 자기관리 커뮤니티',
    problem: '운동·식단·체중 기록을 한곳에서 꾸준히 나눌 공간이 필요했습니다.',
    process: [
      'Supabase Auth와 RLS로 별도 백엔드 없이 로그인과 데이터 권한 처리',
      'MUI 컴포넌트와 반응형 Grid로 화면 구성',
      'API 키는 저장소 Secrets로 관리하고 GitHub Actions에서 빌드·배포',
    ],
    result: '프론트엔드만으로 인증과 데이터베이스를 갖춘 커뮤니티 배포',
    tags: ['React', 'MUI', 'Supabase', 'GitHub Actions'],
    demoUrl: 'https://sunhyue1027-pixel.github.io/my-community/',
    codeUrl: 'https://github.com/sunhyue1027-pixel/my-community',
  },
  {
    id: 'ui-lab',
    badge: 'LAB',
    mark: 'UI',
    thumb: 'pink',
    title: 'UI 컴포넌트 랩',
    summary: '자주 쓰는 UI 컴포넌트 8종을 직접 구현하고 비교한 실험실',
    problem: '화면마다 버튼과 입력창 스타일이 달라지면서 일관성이 쉽게 깨졌습니다.',
    process: [
      '버튼, 입력창, 내비게이션, 드롭다운, 체크박스, 라디오, 슬라이더, 모달을 섹션별로 구현',
      '컴포넌트마다 파일을 분리해 독립적으로 수정할 수 있게 구성',
    ],
    result: '이 포트폴리오의 Playground로 이어진 컴포넌트 설계 기반',
    tags: ['React', 'Vite', 'Component'],
    demoUrl: '',
    codeUrl: 'https://github.com/sunhyue1027-pixel/my-first-website/tree/main/ui_test',
  },
  {
    id: 'portfolio',
    badge: 'THIS SITE',
    mark: 'B/B',
    thumb: 'coconut',
    title: 'Block by Block 포트폴리오',
    summary: '라이프스타일 브랜드 쇼핑몰 구조를 참고해 만든, 지금 보고 계신 이 사이트',
    problem: '신입 포트폴리오는 형식이 비슷해서 기억에 남기 어렵다고 생각했습니다.',
    process: [
      '레퍼런스 사이트를 첫인상·디자인·UX·콘텐츠 관점으로 분석하고 기획서 작성',
      '배너 슬라이드, 카테고리, 상품형 그리드, 탭 큐레이션 구조를 포트폴리오에 맞게 재해석',
      '방문자가 직접 버튼을 조립하는 Playground와 뒤집히는 스킬 카드 구현',
    ],
    result: '쇼핑하듯 둘러보는 포트폴리오를 GitHub Actions로 자동 배포',
    tags: ['React', 'MUI', 'GitHub Pages'],
    demoUrl: '',
    codeUrl: 'https://github.com/sunhyue1027-pixel/portfolio',
  },
];

export default PROJECTS;
