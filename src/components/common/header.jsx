import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import MenuIcon from '@mui/icons-material/Menu';

import PROFILE from '../../utils/profile.js';
import SECTIONS from '../../utils/sections.js';

const NAV_LINK_STYLE = {
  fontFamily: 'h1.fontFamily',
  fontWeight: 600,
  fontSize: '0.9rem',
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'text.primary',
  textDecoration: 'none',
  px: 1.5,
  py: 1,
  borderRadius: 999,
  transition: 'background-color 0.2s ease',
  '&:hover': { bgcolor: 'pastel.skyLight' },
  '&:focus-visible': { outline: '2px solid', outlineColor: 'pastel.skyDark' },
};

/**
 * Header 컴포넌트
 * 쇼핑몰 GNB처럼 로고, 대문자 메뉴, 오른쪽 아이콘(GitHub, 메일)으로 구성한 상단 고정 헤더.
 * 모바일에서는 햄버거 버튼과 Drawer 메뉴로 바뀐다.
 *
 * Props:
 * @param {string} logoText - 로고 텍스트 [Optional, 기본값: 'block.dev']
 *
 * Example usage:
 * <Header logoText="block.dev" />
 */
function Header({ logoText = 'block.dev' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <AppBar
      position="sticky"
      elevation={ 0 }
      sx={ {
        bgcolor: 'rgba(251, 245, 239, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Toolbar disableGutters sx={ { minHeight: { xs: 56, md: 72 }, gap: 2 } }>
          <Box
            component="a"
            href="#top"
            sx={ { fontFamily: 'h1.fontFamily', fontWeight: 800, fontSize: '1.4rem', color: 'text.primary', textDecoration: 'none' } }
          >
            { logoText }
            <Box component="span" sx={ { color: 'pastel.skyDark' } }>.</Box>
          </Box>

          <Box component="nav" aria-label="주요 메뉴" sx={ { display: { xs: 'none', md: 'flex' }, gap: 1, mx: 'auto' } }>
            { SECTIONS.map((item) => (
              <Box component="a" key={ item.id } href={ `#${item.id}` } sx={ NAV_LINK_STYLE }>
                { item.label }
              </Box>
            )) }
          </Box>

          <Box sx={ { display: 'flex', gap: 0.5, ml: { xs: 'auto', md: 0 } } }>
            <IconButton
              component="a"
              href={ PROFILE.githubUrl }
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub 열기"
              sx={ { color: 'text.primary' } }
            >
              <GitHubIcon />
            </IconButton>
            { PROFILE.email && (
              <IconButton component="a" href={ `mailto:${PROFILE.email}` } aria-label="메일 보내기" sx={ { color: 'text.primary' } }>
                <EmailOutlinedIcon />
              </IconButton>
            ) }
            <IconButton
              aria-label="메뉴 열기"
              onClick={ () => setIsMenuOpen(true) }
              sx={ { display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' } }
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={ isMenuOpen } onClose={ handleCloseMenu }>
        <Box sx={ { width: 260, p: 2, bgcolor: 'background.default', height: '100%' } }>
          <Box sx={ { display: 'flex', justifyContent: 'flex-end' } }>
            <IconButton aria-label="메뉴 닫기" onClick={ handleCloseMenu }>
              <CloseIcon />
            </IconButton>
          </Box>
          <List component="nav" aria-label="주요 메뉴">
            { SECTIONS.map((item) => (
              <ListItemButton
                key={ item.id }
                component="a"
                href={ `#${item.id}` }
                onClick={ handleCloseMenu }
                sx={ { borderRadius: 2 } }
              >
                <ListItemText
                  primary={ item.label }
                  slotProps={ { primary: { sx: { fontFamily: 'h1.fontFamily', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' } } } }
                />
              </ListItemButton>
            )) }
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Header;
