import Box from '@mui/material/Box';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BoltIcon from '@mui/icons-material/Bolt';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ExtensionIcon from '@mui/icons-material/Extension';
import FaceOutlinedIcon from '@mui/icons-material/FaceOutlined';

import Reveal from '../ui/reveal.jsx';
import SectionContainer from '../ui/section-container.jsx';

/**
 * 카테고리 목록 (원형 아이콘 메뉴)
 * - circle: 원 배경색 / iconColor: 아이콘 색
 */
const CATEGORIES = [
  { label: 'Work', description: '프로젝트', href: '#projects', Icon: AutoAwesomeIcon, circle: 'pastel.sky', iconColor: 'text.primary' },
  { label: 'Skills', description: '기술 스택', href: '#skills', Icon: BoltIcon, circle: 'pastel.yellow', iconColor: 'text.primary' },
  { label: 'Playground', description: '직접 조립', href: '#playground', Icon: ExtensionIcon, circle: 'pastel.pink', iconColor: 'text.primary' },
  { label: 'About', description: '브랜드 스토리', href: '#about', Icon: FaceOutlinedIcon, circle: 'pastel.coconut', iconColor: 'pastel.cream' },
  { label: 'Contact', description: '연락하기', href: '#contact', Icon: EmailOutlinedIcon, circle: 'background.paper', iconColor: 'text.primary' },
];

/**
 * CategorySection 컴포넌트
 * 쇼핑몰 'Shop by Category'처럼 원형 아이콘으로 각 섹션에 바로 이동하는 메뉴
 *
 * Example usage:
 * <CategorySection />
 */
function CategorySection() {
  return (
    <SectionContainer id="category" title="Explore by Category" subtitle="궁금한 곳으로 바로 이동해 보세요">
      <Box
        component="ul"
        sx={ {
          listStyle: 'none',
          m: 0,
          p: 0,
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(5, 1fr)' },
          rowGap: 4,
          columnGap: 2,
        } }
      >
        { CATEGORIES.map(({ label, description, href, Icon, circle, iconColor }, index) => (
          <Box component="li" key={ label }>
            <Reveal delay={ index * 70 }>
              <Box
                component="a"
                href={ href }
                sx={ {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1.5,
                  color: 'text.primary',
                  textDecoration: 'none',
                  borderRadius: 3,
                  '&:hover .category-circle': { transform: 'translateY(-6px)' },
                  '&:focus-visible': { outline: '2px solid', outlineColor: 'pastel.skyDark', outlineOffset: 4 },
                } }
              >
                <Box
                  className="category-circle"
                  sx={ {
                    width: { xs: 76, md: 120 },
                    height: { xs: 76, md: 120 },
                    borderRadius: '50%',
                    bgcolor: circle,
                    color: iconColor,
                    border: circle === 'background.paper' ? 1 : 0,
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.3s ease',
                    '& svg': { fontSize: { xs: 30, md: 44 } },
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                  } }
                >
                  <Icon />
                </Box>
                <Box sx={ { textAlign: 'center' } }>
                  <Box sx={ { fontFamily: 'h1.fontFamily', fontWeight: 700, fontSize: { xs: '0.95rem', md: '1.1rem' } } }>{ label }</Box>
                  <Box sx={ { fontSize: '0.8rem', color: 'text.secondary' } }>{ description }</Box>
                </Box>
              </Box>
            </Reveal>
          </Box>
        )) }
      </Box>
    </SectionContainer>
  );
}

export default CategorySection;
