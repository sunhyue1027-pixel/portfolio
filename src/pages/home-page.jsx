import Box from '@mui/material/Box';

import Footer from '../components/common/footer.jsx';
import Header from '../components/common/header.jsx';
import NoticeBar from '../components/common/notice-bar.jsx';
import AboutSection from '../components/landing/about-section.jsx';
import CategorySection from '../components/landing/category-section.jsx';
import ContactSection from '../components/landing/contact-section.jsx';
import HeroBanner from '../components/landing/hero-banner.jsx';
import PlaygroundSection from '../components/landing/playground-section.jsx';
import ProjectsSection from '../components/landing/projects-section.jsx';
import SkillsSection from '../components/landing/skills-section.jsx';
import PROFILE from '../utils/profile.js';

/**
 * HomePage 컴포넌트
 * 라이프스타일 쇼핑몰 메인 구조를 참고한 원페이지 포트폴리오
 * 공지 띠 → 헤더 → 배너 슬라이드 → 카테고리 → 베스트 프로젝트 → 스킬 탭
 * → Make Your Own(Playground) → 브랜드 스토리(About) → 연락(Contact) → 푸터
 *
 * Example usage:
 * <HomePage />
 */
function HomePage() {
  return (
    <>
      <Box id="top">
        <NoticeBar />
      </Box>
      <Header logoText={ PROFILE.logoText } />
      <Box component="main" sx={ { flex: 1 } }>
        <HeroBanner />
        <CategorySection />
        <ProjectsSection />
        <SkillsSection />
        <PlaygroundSection />
        <AboutSection />
        <ContactSection />
      </Box>
      <Footer ownerName={ PROFILE.name || PROFILE.logoText } />
    </>
  );
}

export default HomePage;
