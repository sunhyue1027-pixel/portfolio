/** 숙련도 기준 (사이트에 그대로 공개) */
export const SKILL_LEVELS = [
  { level: 1, name: '학습', description: '공식 문서나 강의로 기본 문법을 익힘' },
  { level: 2, name: '구현', description: '예제가 아닌 내 코드로 기능을 만들어 봄' },
  { level: 3, name: '적용', description: '실제 배포한 프로젝트에 사용함' },
  { level: 4, name: '설명', description: '규칙과 문서를 만들어 남에게 설명할 수 있음' },
];

/** 스킬 탭 목록 (key가 'all'이면 전체) */
export const SKILL_TABS = [
  { key: 'all', label: 'ALL' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'design', label: 'Design System' },
  { key: 'ship', label: 'Data & Deploy' },
  { key: 'ai', label: 'AI 협업' },
];

/**
 * 스킬 목록
 * - category: SKILL_TABS의 key
 * - evidence: 카드 뒷면에 보여줄 근거 (실제 작업물 기준)
 * - isBonus: 주력 기술 외 추가 역량 표시
 */
export const SKILLS = [
  {
    name: 'HTML / CSS',
    category: 'frontend',
    level: 3,
    evidence: ['반응형 랜딩 페이지 제작과 배포', '시맨틱 마크업, 미디어 쿼리 적용'],
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    level: 3,
    evidence: ['MO:ON 일정·피드 로직 구현', '외부 API 서버 3곳 순차 재시도 처리'],
  },
  {
    name: 'React',
    category: 'frontend',
    level: 3,
    evidence: ['배포한 React 앱 4개', 'Hook과 상태 관리로 화면 구성'],
  },
  {
    name: 'MUI',
    category: 'design',
    level: 4,
    evidence: ['Grid·반응형 디자인 규칙 문서화', '테마로 사이트 전체 컬러·폰트 관리'],
  },
  {
    name: 'Supabase',
    category: 'ship',
    level: 3,
    evidence: ['Auth + Postgres + RLS 설계', '테이블 7개와 Storage 버킷 운영'],
  },
  {
    name: 'Git / GitHub Actions',
    category: 'ship',
    level: 3,
    evidence: ['Actions로 빌드·자동 배포', '프로젝트별 저장소 분리 운영'],
  },
  {
    name: 'AI 협업 · Claude Code',
    category: 'ai',
    level: 4,
    evidence: ['CLAUDE.md로 AI 작업 규칙 설계', '코드 컨벤션·디자인 규칙 문서화'],
    isBonus: true,
  },
];
