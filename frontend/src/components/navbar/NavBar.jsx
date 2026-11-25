import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { styles } from './NavBar.styles';

const NAV_LINKS = [
  { label: 'List Items', to: '/inventory' },
  { label: 'Transactions', to: '/transactions' },
  { label: 'About Us', to: '/about' },
];

function NavBar() {
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);

  const isOpen = Boolean(anchorEl);
  const isRouteActive = (to) =>
    to === '/inventory'
      ? location.pathname === '/inventory' || location.pathname === '/'
      : location.pathname === to;

  const handleOpenMenu = (event) => setAnchorEl(event.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  return (
    <AppBar position="static" sx={styles.appBar}>
      <Toolbar sx={styles.toolbar}>
        <Typography component={Link} to="/inventory" sx={styles.logo}>
          Inventory Manager
        </Typography>

        <Box sx={styles.navLinksContainer}>
          {NAV_LINKS.map((item) => (
            <Button
              key={item.to}
              component={Link}
              to={item.to}
              sx={styles.navButton(isRouteActive(item.to))}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <IconButton
          color="inherit"
          aria-label="open menu"
          edge="end"
          onClick={handleOpenMenu}
          sx={styles.menuButton}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: styles.menuPaper } }}
      >
        {NAV_LINKS.map((item) => (
          <MenuItem
            key={item.to}
            component={Link}
            to={item.to}
            onClick={handleCloseMenu}
            sx={styles.menuItem(isRouteActive(item.to))}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
}

export default NavBar;