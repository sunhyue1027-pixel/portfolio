import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';

import SECTIONS from '../../utils/sections.js';

const NAV_ITEMS = SECTIONS.filter((section) => section.isInNav);

/**
 * Header 컴포넌트
 * 상단 고정 내비게이션. 데스크톱은 가로 메뉴, 모바일은 햄버거 버튼과 Drawer로 표시한다.
 *
 * Props:
 * @param {string} logoText - 로고 자리에 표시할 텍스트 [Optional, 기본값: 'block.dev']
 *
 * Example usage:
 * <Header logoText="hong.dev" />
 */
function Header({ logoText = 'block.dev' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCloseMenu = () => setIsMenuOpen(false);

  return (
    <AppBar
      position="sticky"
      elevation={ 0 }
      sx={ {
        bgcolor: 'rgba(247, 246, 242, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      } }
    >
      <Container maxWidth="lg" sx={ { px: { xs: 2, md: 3 } } }>
        <Toolbar disableGutters sx={ { justifyContent: 'space-between' } }>
          <Box
            component="a"
            href="#hero"
            sx={ {
              fontFamily: 'h1.fontFamily',
              fontWeight: 700,
              fontSize: '1.25rem',
              color: 'text.primary',
              textDecoration: 'none',
            } }
          >
            { logoText }
            <Box component="span" sx={ { color: 'primary.main' } }>.</Box>
          </Box>

          <Box component="nav" sx={ { display: { xs: 'none', md: 'flex' }, gap: 1 } }>
            { NAV_ITEMS.map((item) => (
              <Button key={ item.id } href={ `#${item.id}` } color="inherit" sx={ { px: 2 } }>
                { item.label }
              </Button>
            )) }
          </Box>

          <IconButton
            aria-label="메뉴 열기"
            onClick={ () => setIsMenuOpen(true) }
            sx={ { display: { xs: 'inline-flex', md: 'none' } } }
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={ isMenuOpen } onClose={ handleCloseMenu }>
        <Box sx={ { width: 260, p: 2 } }>
          <Box sx={ { display: 'flex', justifyContent: 'flex-end' } }>
            <IconButton aria-label="메뉴 닫기" onClick={ handleCloseMenu }>
              <CloseIcon />
            </IconButton>
          </Box>
          <List component="nav">
            { NAV_ITEMS.map((item) => (
              <ListItemButton
                key={ item.id }
                component="a"
                href={ `#${item.id}` }
                onClick={ handleCloseMenu }
                sx={ { borderRadius: 2 } }
              >
                <ListItemText primary={ item.label } />
              </ListItemButton>
            )) }
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Header;
