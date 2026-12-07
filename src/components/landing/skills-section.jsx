import { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import SectionContainer from '../ui/section-container.jsx';
import SkillCard from '../ui/skill-card.jsx';
import { SKILL_LEVELS, SKILL_TABS, SKILLS } from '../../utils/skills.js';

/**
 * SkillsSection 컴포넌트
 * 쇼핑몰 큐레이션 탭처럼 분야별로 스킬 카드를 골라 보는 섹션 + 숙련도 기준 안내
 *
 * Example usage:
 * <SkillsSection />
 */
function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleSkills = activeTab === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === activeTab);

  return (
    <SectionContainer
      id="skills"
      title="Skill Set"
      subtitle="퍼센트 대신 근거로 보여드려요. 카드를 누르면 그 레벨을 받은 이유가 나타납니다."
      sx={ { bgcolor: 'pastel.skyLight' } }
    >
      <Tabs
        value={ activeTab }
        onChange={ (event, next) => setActiveTab(next) }
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="스킬 분야"
        sx={ {
          mb: 3,
          minHeight: 0,
          '& .MuiTabs-flexContainer': { gap: 1, justifyContent: { md: 'center' } },
          '& .MuiTabs-indicator': { display: 'none' },
        } }
      >
        { SKILL_TABS.map((tab) => (
          <Tab
            key={ tab.key }
            value={ tab.key }
            label={ tab.label }
            id={ `skill-tab-${tab.key}` }
            aria-controls="skill-tabpanel"
            sx={ {
              minHeight: 0,
              borderRadius: 999,
              px: 2.5,
              py: 1,
              textTransform: 'none',
              fontFamily: 'h1.fontFamily',
              fontWeight: 600,
              color: 'text.primary',
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              '&.Mui-selected': { bgcolor: 'pastel.coconut', color: 'pastel.cream', borderColor: 'pastel.coconut' },
            } }
          />
        )) }
      </Tabs>

      <Box
        component="ol"
        aria-label="숙련도 기준"
        sx={ {
          listStyle: 'none',
          m: 0,
          mb: { xs: 3, md: 4 },
          p: 0,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: { xs: 1.5, md: 3 },
          fontSize: '0.8rem',
          color: 'text.secondary',
        } }
      >
        { SKILL_LEVELS.map((item) => (
          <Box component="li" key={ item.level } title={ item.description }>
            <Box component="span" sx={ { fontFamily: 'overline.fontFamily', fontWeight: 600, color: 'text.primary' } }>
              Lv.{ item.level } { item.name }
            </Box>
            { ' · ' }
            { item.description }
          </Box>
        )) }
      </Box>

      <Box role="tabpanel" id="skill-tabpanel" aria-labelledby={ `skill-tab-${activeTab}` }>
        <Grid container spacing={ { xs: 2, md: 3 } } sx={ { justifyContent: 'center' } }>
          { visibleSkills.map((skill) => (
            <Grid key={ skill.name } size={ { xs: 12, sm: 6, md: 3 } }>
              <SkillCard name={ skill.name } level={ skill.level } evidence={ skill.evidence } isBonus={ skill.isBonus } />
            </Grid>
          )) }
        </Grid>
      </Box>
    </SectionContainer>
  );
}

export default SkillsSection;
