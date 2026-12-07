import Box from '@mui/material/Box';

import ProjectCard from '../ui/project-card.jsx';
import Reveal from '../ui/reveal.jsx';
import SectionContainer from '../ui/section-container.jsx';
import PROJECTS from '../../utils/projects.js';

/**
 * ProjectsSection 컴포넌트
 * 문제 → 과정 → 결과 구조의 프로젝트 카드 목록
 *
 * Example usage:
 * <ProjectsSection />
 */
function ProjectsSection() {
  return (
    <SectionContainer id="projects" eyebrow="03 / Work" title="Projects">
      <Box sx={ { display: 'flex', flexDirection: 'column', gap: { xs: 3, md: 4 } } }>
        { PROJECTS.map((project, index) => (
          <Reveal key={ project.id }>
            <ProjectCard index={ index } project={ project } />
          </Reveal>
        )) }
      </Box>
    </SectionContainer>
  );
}

export default ProjectsSection;
