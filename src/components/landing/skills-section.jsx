import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import Reveal from '../ui/reveal.jsx';
import SectionContainer from '../ui/section-container.jsx';
import SkillCard from '../ui/skill-card.jsx';
import { SKILL_LEVELS, SKILLS } from '../../utils/skills.js';

/**
 * SkillsSection 컴포넌트
 * 숙련도 기준표와 뒤집히는 스킬 카드 목록
 *
 * Example usage:
 * <SkillsSection />
 */
function SkillsSection() {
  return (
    <SectionContainer id="skills" eyebrow="02 / Skills" title="Skills">
      <Typography variant="body1" color="text.secondary" sx={ { mb: 3, maxWidth: 640 } }>
        퍼센트 대신 근거로 보여드립니다. 카드를 누르면 그 레벨을 받은 이유가 나타납니다.
      </Typography>

      <Box
        component="ol"
        aria-label="숙련도 기준"
        sx={ {
          listStyle: 'none',
          m: 0,
          mb: { xs: 4, md: 5 },
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: 1.5,
        } }
      >
        { SKILL_LEVELS.map((item) => (
          <Box
            component="li"
            key={ item.level }
            sx={ { borderTop: 3, borderColor: 'primary.main', pt: 1.5 } }
          >
            <Box sx={ { fontFamily: 'overline.fontFamily', fontWeight: 500, fontSize: '0.85rem' } }>
              Lv.{ item.level } { item.name }
            </Box>
            <Box sx={ { fontSize: '0.85rem', color: 'text.secondary', mt: 0.5 } }>{ item.description }</Box>
          </Box>
        )) }
      </Box>

      <Grid container spacing={ { xs: 2, md: 3 } }>
        { SKILLS.map((skill, index) => (
          <Grid key={ skill.name } size={ { xs: 12, sm: 6, md: 3 } }>
            <Reveal delay={ (index % 4) * 80 }>
              <SkillCard
                name={ skill.name }
                level={ skill.level }
                evidence={ skill.evidence }
                isBonus={ skill.isBonus }
              />
            </Reveal>
          </Grid>
        )) }
      </Grid>
    </SectionContainer>
  );
}

export default SkillsSection;
