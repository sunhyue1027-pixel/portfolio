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

/** 컬러 패널 배경색별 글자색 */
const PANEL_TONES = {
  sky: { bgcolor: 'pastel.sky', color: 'text.primary' },
  yellow: { bgcolor: 'pastel.yellow', color: 'text.primary' },
  pink: { bgcolor: 'pastel.pink', color: 'text.primary' },
  coconut: { bgcolor: 'pastel.coconut', color: 'pastel.cream' },
};

/**
 * 브랜드 스토리 행 목록
 * - panelTitle: 컬러 패널에 크게 들어갈 영문 제목
 * - heading / body: 오른쪽 설명
 */
const STORY_ROWS = [
  {
    key: 'started',
    tone: 'sky',
    panelTitle: 'How I Started',
    heading: '첫 배포의 재미에서 시작했어요',
    body: (
      <Typography variant="body1" color="text.secondary">
        Claude Code와 함께 첫 웹사이트를 만들고 GitHub Pages에 직접 배포하면서, 내가 만든 화면이 실제 주소로
        열리는 순간의 재미를 알게 됐습니다. 그 뒤로 UI 컴포넌트, 디자인 시스템, Supabase 연동까지 한 블록씩 넓혀 가고 있습니다.
      </Typography>
    ),
  },
  {
    key: 'value',
    tone: 'yellow',
    panelTitle: 'What I Value',
    heading: '개발할 때 지키는 세 가지',
    body: (
      <Box component="ul" sx={ { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.5 } }>
        { VALUES.map((value) => (
          <Box component="li" key={ value.keyword } sx={ { display: 'flex', gap: 2, alignItems: 'baseline' } }>
            <Box sx={ { fontWeight: 700, minWidth: 88 } }>{ value.keyword }</Box>
            <Box sx={ { color: 'text.secondary' } }>{ value.text }</Box>
          </Box>
        )) }
      </Box>
    ),
  },
  {
    key: 'interest',
    tone: 'pink',
    panelTitle: 'Off the Screen',
    heading: '관심사가 곧 프로젝트가 됩니다',
    body: (
      <Box component="ul" sx={ { listStyle: 'none', m: 0, p: 0, display: 'flex', flexDirection: 'column', gap: 1.5 } }>
        { INTERESTS.map((item) => (
          <Box component="li" key={ item.from } sx={ { display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' } }>
            <Box component="span" sx={ { bgcolor: 'pastel.yellowLight', border: 1, borderColor: 'pastel.yellow', borderRadius: 999, px: 1.5, py: 0.5 } }>
              { item.from }
            </Box>
            <Box component="span" aria-hidden="true" sx={ { color: 'pastel.skyDark', fontWeight: 700 } }>→</Box>
            <Box component="span" sx={ { fontWeight: 600 } }>{ item.to }</Box>
          </Box>
        )) }
      </Box>
    ),
  },
  {
    key: 'next',
    tone: 'coconut',
    panelTitle: 'What\'s Next',
    heading: '디자인 시스템을 직접 설계하고 운영하는 개발자',
    body: (
      <Typography variant="body1" color="text.secondary">
        컴포넌트 하나에서 시작해, 팀 전체가 함께 쓰는 블록 상자를 만드는 것이 목표입니다.
      </Typography>
    ),
  },
];

/**
 * AboutSection 컴포넌트
 * 쇼핑몰 브랜드 소개 페이지처럼 슬로건과, 컬러 패널·설명이 번갈아 나오는 스토리로 자기소개
 *
 * Example usage:
 * <AboutSection />
 */
function AboutSection() {
  return (
    <SectionContainer id="about" title="Brand Story" subtitle="block.dev가 만들어진 이야기">
      <Reveal sx={ { textAlign: 'center', mb: { xs: 6, md: 8 } } }>
        <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 800, fontSize: { xs: '2.6rem', md: '4.2rem' }, lineHeight: 1.1 } }>
          Compo
          <Box component="span" sx={ { color: 'pastel.skyDark' } }>-</Box>
          sable
        </Box>
        <Typography variant="body1" color="text.secondary" sx={ { mt: 1.5, fontSize: { xs: '1rem', md: '1.15rem' } } }>
          Component + Possible. 컴포넌트를 조립하면 무엇이든 만들 수 있다고 믿습니다.
        </Typography>
      </Reveal>

      <Box sx={ { display: 'flex', flexDirection: 'column', gap: { xs: 5, md: 7 } } }>
        { STORY_ROWS.map((row, index) => (
          <Reveal key={ row.key }>
            <Grid
              container
              spacing={ { xs: 3, md: 6 } }
              sx={ { alignItems: 'center', flexDirection: { md: index % 2 === 1 ? 'row-reverse' : 'row' } } }
            >
              <Grid size={ { xs: 12, md: 6 } }>
                <Box
                  sx={ {
                    ...PANEL_TONES[row.tone],
                    borderRadius: { xs: 4, md: 6 },
                    minHeight: { xs: 160, md: 260 },
                    p: { xs: 3, md: 5 },
                    display: 'flex',
                    alignItems: 'flex-end',
                  } }
                >
                  <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 800, fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1.05 } }>
                    { row.panelTitle }
                  </Box>
                </Box>
              </Grid>
              <Grid size={ { xs: 12, md: 6 } }>
                <Typography variant="h3" sx={ { fontSize: { xs: '1.35rem', md: '1.7rem' }, mb: 2 } }>
                  { row.heading }
                </Typography>
                { row.body }
              </Grid>
            </Grid>
          </Reveal>
        )) }
      </Box>
    </SectionContainer>
  );
}

export default AboutSection;
