import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

import Reveal from '../ui/reveal.jsx';
import SectionContainer from '../ui/section-container.jsx';

const VALUES = [
  { keyword: '재사용', text: '한 번 만든 컴포넌트는 어디서든 다시 쓸 수 있게' },
  { keyword: '일관성', text: '화면보다 규칙(디자인 시스템)을 먼저' },
  { keyword: '사용자 우선', text: '머티리얼 디자인 UX 원칙에 충실하게' },
];

const INTERESTS = [
  { from: '운동 기록', to: '운동 커뮤니티' },
  { from: '일정과 약속', to: 'MO:ON 스케줄 관리' },
  { from: '들쭉날쭉한 UI', to: 'UI 컴포넌트 랩' },
];

const CARD_STYLE = {
  height: '100%',
  bgcolor: 'background.paper',
  border: 1,
  borderColor: 'divider',
  borderRadius: 4,
  p: { xs: 3, md: 4 },
};

const CARD_LABEL_STYLE = {
  fontFamily: 'overline.fontFamily',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  color: 'primary.dark',
  mb: 1,
};

/**
 * AboutSection 컴포넌트
 * 조어 슬로건과 4개 카드(시작, 가치관, 관심사, 목표)로 자기소개
 *
 * Example usage:
 * <AboutSection />
 */
function AboutSection() {
  return (
    <SectionContainer id="about" eyebrow="01 / About" title="About Me">
      <Reveal sx={ { mb: { xs: 4, md: 6 } } }>
        <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 700, fontSize: { xs: '2rem', md: '3.2rem' }, lineHeight: 1.2 } }>
          Compo
          <Box component="span" sx={ { color: 'primary.main' } }>-</Box>
          sable
        </Box>
        <Typography variant="body1" color="text.secondary" sx={ { mt: 1, fontSize: { xs: '1rem', md: '1.15rem' } } }>
          Component + Possible. 컴포넌트를 조립하면 무엇이든 만들 수 있다고 믿습니다.
        </Typography>
      </Reveal>

      <Grid container spacing={ { xs: 2, md: 3 } }>
        <Grid size={ { xs: 12, md: 6 } }>
          <Reveal sx={ { height: '100%' } }>
            <Box sx={ CARD_STYLE }>
              <Box sx={ CARD_LABEL_STYLE }>HOW I STARTED</Box>
              <Typography variant="h4" sx={ { fontSize: '1.35rem', mb: 1.5 } }>첫 배포의 재미에서 시작했어요</Typography>
              <Typography variant="body1" color="text.secondary">
                Claude Code와 함께 첫 웹사이트를 만들고 GitHub Pages에 직접 배포하면서, 내가 만든 화면이
                실제 주소로 열리는 순간의 재미를 알게 됐습니다. 그 뒤로 UI 컴포넌트, 디자인 시스템,
                Supabase 연동까지 한 블록씩 넓혀 가고 있습니다.
              </Typography>
            </Box>
          </Reveal>
        </Grid>

        <Grid size={ { xs: 12, md: 6 } }>
          <Reveal delay={ 100 } sx={ { height: '100%' } }>
            <Box sx={ CARD_STYLE }>
              <Box sx={ CARD_LABEL_STYLE }>WHAT I VALUE</Box>
              <Box component="ul" sx={ { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 2 } }>
                { VALUES.map((value) => (
                  <Box component="li" key={ value.keyword } sx={ { display: 'flex', gap: 2, alignItems: 'baseline' } }>
                    <Box sx={ { fontWeight: 700, minWidth: 88, fontSize: '1.1rem' } }>{ value.keyword }</Box>
                    <Box sx={ { color: 'text.secondary' } }>{ value.text }</Box>
                  </Box>
                )) }
              </Box>
            </Box>
          </Reveal>
        </Grid>

        <Grid size={ { xs: 12, md: 6 } }>
          <Reveal sx={ { height: '100%' } }>
            <Box sx={ CARD_STYLE }>
              <Box sx={ CARD_LABEL_STYLE }>OFF THE SCREEN</Box>
              <Typography variant="h4" sx={ { fontSize: '1.35rem', mb: 2 } }>관심사가 곧 프로젝트가 됩니다</Typography>
              <Box component="ul" sx={ { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.5 } }>
                { INTERESTS.map((item) => (
                  <Box
                    component="li"
                    key={ item.from }
                    sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' } }
                  >
                    <Box component="span" sx={ { bgcolor: 'secondary.light', borderRadius: 999, px: 1.5, py: 0.5 } }>
                      { item.from }
                    </Box>
                    <Box component="span" aria-hidden="true" sx={ { color: 'primary.main', fontWeight: 700 } }>→</Box>
                    <Box component="span" sx={ { fontWeight: 600 } }>{ item.to }</Box>
                  </Box>
                )) }
              </Box>
            </Box>
          </Reveal>
        </Grid>

        <Grid size={ { xs: 12, md: 6 } }>
          <Reveal delay={ 100 } sx={ { height: '100%' } }>
            <Box sx={ { ...CARD_STYLE, bgcolor: 'text.primary', color: 'background.paper', borderColor: 'text.primary' } }>
              <Box sx={ { ...CARD_LABEL_STYLE, color: 'secondary.main' } }>WHAT&apos;S NEXT</Box>
              <Typography variant="h4" sx={ { fontSize: { xs: '1.5rem', md: '1.8rem' }, lineHeight: 1.35 } }>
                디자인 시스템을 직접 설계하고 운영하는 프론트엔드 개발자
              </Typography>
              <Typography variant="body1" sx={ { mt: 2, opacity: 0.75 } }>
                컴포넌트 하나에서 시작해, 팀 전체가 함께 쓰는 블록 상자를 만드는 것이 목표입니다.
              </Typography>
            </Box>
          </Reveal>
        </Grid>
      </Grid>
    </SectionContainer>
  );
}

export default AboutSection;
