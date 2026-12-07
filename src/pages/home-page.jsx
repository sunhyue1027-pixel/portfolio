import Box from '@mui/material/Box';

import Footer from '../components/common/footer.jsx';
import Header from '../components/common/header.jsx';
import AboutSection from '../components/landing/about-section.jsx';
import ContactSection from '../components/landing/contact-section.jsx';
import HeroSection from '../components/landing/hero-section.jsx';
import PlaygroundSection from '../components/landing/playground-section.jsx';
import ProjectsSection from '../components/landing/projects-section.jsx';
import SkillsSection from '../components/landing/skills-section.jsx';
import PROFILE from '../utils/profile.js';

/**
 * HomePage 컴포넌트
 * 포트폴리오 원페이지: Hero → About → Skills → Projects → Playground → Contact
 *
 * Example usage:
 * <HomePage />
 */
function HomePage() {
  return (
    <>
      <Header logoText={ PROFILE.logoText } />
      <Box component="main" sx={ { flex: 1 } }>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <PlaygroundSection />
        <ContactSection />
      </Box>
      <Footer ownerName={ PROFILE.name || PROFILE.logoText } />
    </>
  );
}

export default HomePage;
