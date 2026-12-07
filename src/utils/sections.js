/**
 * 포트폴리오 섹션 목록 (내비게이션 메뉴에 사용)
 * - id: 스크롤 이동용 앵커 id
 * - label: 메뉴 표시 이름
 * - isInNav: 상단 메뉴 노출 여부
 */
const SECTIONS = [
  { id: 'hero', label: 'Home', isInNav: false },
  { id: 'about', label: 'About', isInNav: true },
  { id: 'skills', label: 'Skills', isInNav: true },
  { id: 'projects', label: 'Work', isInNav: true },
  { id: 'playground', label: 'Playground', isInNav: true },
  { id: 'contact', label: 'Contact', isInNav: true },
];

export default SECTIONS;
