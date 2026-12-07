import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import useMediaQuery from '@mui/material/useMediaQuery';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import ButtonsVisual from '../ui/buttons-visual.jsx';
import CalendarVisual from '../ui/calendar-visual.jsx';
import HeroBlocks from '../ui/hero-blocks.jsx';
import HeroSlide from '../ui/hero-slide.jsx';
import PROFILE from '../../utils/profile.js';
import PROJECTS from '../../utils/projects.js';

const AUTOPLAY_MS = 6000;

const moonProject = PROJECTS.find((project) => project.id === 'moon');

const SLIDES = [
  {
    id: 'intro',
    tone: 'sky',
    ariaLabel: '1 / 3, 소개',
    isMainHeading: true,
    eyebrow: 'FRONTEND DEVELOPER PORTFOLIO',
    titleLines: ['I build interfaces,', 'block by block.'],
    description: `작은 컴포넌트로 즐거운 화면을 조립하는 ${PROFILE.role}${PROFILE.name ? ` ${PROFILE.name}` : ''}입니다.`,
    cta: { label: '프로젝트 보기', href: '#projects' },
  },
  {
    id: 'moon',
    tone: 'yellow',
    ariaLabel: '2 / 3, 신규 프로젝트 MO:ON',
    eyebrow: 'NEW PROJECT',
    titleLines: ['MO:ON', '스케줄 관리'],
    description: '일정부터 약속 장소 주변 맛집까지 한 번에 관리하는 모바일 중심 서비스',
    cta: { label: '사이트 보기', href: moonProject?.demoUrl ?? '#projects', isExternal: Boolean(moonProject?.demoUrl) },
  },
  {
    id: 'play',
    tone: 'coconut',
    ariaLabel: '3 / 3, Playground',
    eyebrow: 'MAKE YOUR OWN',
    titleLines: ['Make Your', 'Own Button.'],
    description: '옵션을 고르면 미리보기와 React 코드가 함께 바뀌는 컴포넌트 놀이터',
    cta: { label: 'Playground 가기', href: '#playground' },
  },
];

const VISUALS = {
  intro: <HeroBlocks />,
  moon: <CalendarVisual />,
  play: <ButtonsVisual />,
};

const ARROW_STYLE = {
  bgcolor: 'background.paper',
  color: 'text.primary',
  border: 1,
  borderColor: 'divider',
  '&:hover': { bgcolor: 'pastel.skyLight' },
};

/**
 * HeroBanner 컴포넌트
 * 쇼핑몰 메인 배너처럼 자동으로 넘어가는 슬라이드 3장 (소개, 신규 프로젝트, Playground)
 * 마우스를 올리거나 키보드로 조작 중이면 멈추고, 모션 줄이기 설정 시 자동 재생하지 않는다.
 *
 * Example usage:
 * <HeroBanner />
 */
function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const goTo = (index) => setActiveIndex((index + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  return (
    <Box component="section" aria-label="메인 배너" sx={ { width: '100%', pt: { xs: 2, md: 4 } } }>
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Box
          role="region"
          aria-roledescription="carousel"
          aria-label="소개 슬라이드"
          onMouseEnter={ () => setIsPaused(true) }
          onMouseLeave={ () => setIsPaused(false) }
          onFocus={ () => setIsPaused(true) }
          onBlur={ () => setIsPaused(false) }
          sx={ { position: 'relative' } }
        >
          { /* 모든 슬라이드를 같은 칸에 겹쳐 두어, 가장 긴 슬라이드 높이에 맞춘다. */ }
          <Box sx={ { display: 'grid' } }>
            { SLIDES.map((slide, index) => (
              <HeroSlide
                key={ slide.id }
                slide={ slide }
                visual={ VISUALS[slide.id] }
                isActive={ index === activeIndex }
              />
            )) }
          </Box>

          { /* 슬라이드 조작: 번호, 점, 이전/다음 */ }
          <Box
            sx={ {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mt: 2,
              gap: 2,
            } }
          >
            <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
              <Box sx={ { fontFamily: 'overline.fontFamily', fontSize: '0.85rem' } } aria-live="polite">
                { String(activeIndex + 1).padStart(2, '0') } / { String(SLIDES.length).padStart(2, '0') }
              </Box>
              <Box sx={ { display: 'flex', gap: 1 } }>
                { SLIDES.map((slide, index) => (
                  <Box
                    key={ slide.id }
                    component="button"
                    type="button"
                    aria-label={ `${index + 1}번 슬라이드 보기` }
                    aria-current={ index === activeIndex ? 'true' : undefined }
                    onClick={ () => goTo(index) }
                    sx={ {
                      width: index === activeIndex ? 28 : 10,
                      height: 10,
                      p: 0,
                      border: 0,
                      borderRadius: 999,
                      cursor: 'pointer',
                      bgcolor: index === activeIndex ? 'pastel.coconut' : 'divider',
                      transition: 'width 0.3s ease, background-color 0.3s ease',
                      '&:focus-visible': { outline: '2px solid', outlineColor: 'pastel.skyDark', outlineOffset: 2 },
                    } }
                  />
                )) }
              </Box>
            </Box>
            <Box sx={ { display: 'flex', gap: 1 } }>
              <IconButton aria-label="이전 슬라이드" onClick={ () => goTo(activeIndex - 1) } sx={ ARROW_STYLE }>
                <ChevronLeftIcon />
              </IconButton>
              <IconButton aria-label="다음 슬라이드" onClick={ () => goTo(activeIndex + 1) } sx={ ARROW_STYLE }>
                <ChevronRightIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroBanner;
