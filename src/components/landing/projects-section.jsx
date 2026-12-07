import { useState } from 'react';
import Grid from '@mui/material/Grid';

import ProjectDialog from '../ui/project-dialog.jsx';
import ProjectTile from '../ui/project-tile.jsx';
import Reveal from '../ui/reveal.jsx';
import SectionContainer from '../ui/section-container.jsx';
import PROJECTS from '../../utils/projects.js';

/**
 * ProjectsSection 컴포넌트
 * 쇼핑몰 베스트 상품 그리드처럼 프로젝트를 4열로 보여주고, 누르면 상세 창을 연다.
 *
 * Example usage:
 * <ProjectsSection />
 */
function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <SectionContainer id="projects" title="Best Projects" subtitle="직접 기획하고 배포한 프로젝트예요. 카드를 누르면 자세히 볼 수 있어요.">
      <Grid container spacing={ { xs: 3, md: 3 } }>
        { PROJECTS.map((project, index) => (
          <Grid key={ project.id } size={ { xs: 12, sm: 6, md: 3 } }>
            <Reveal delay={ (index % 4) * 80 } sx={ { height: '100%' } }>
              <ProjectTile project={ project } onOpen={ setSelectedProject } />
            </Reveal>
          </Grid>
        )) }
      </Grid>
      <ProjectDialog project={ selectedProject } onClose={ () => setSelectedProject(null) } />
    </SectionContainer>
  );
}

export default ProjectsSection;
