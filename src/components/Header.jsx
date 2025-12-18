import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import Slide from '@mui/material/Slide';
import IconButton from '@mui/material/IconButton';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import { useColorMode } from '../ColorModeContext';

function HideOnScroll(props) {
    const { children, window } = props;
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
    });

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
}

const navItems = [
    { label: 'Home', id: '#hero' },
    { label: 'Journey', id: '#journey' },
    { label: 'Skills', id: '#skills' },
    { label: 'PrepPilot', id: '#preppilot' },
    { label: 'Projects', id: '#projects' },
    { label: 'Contact', id: '#contact' },
];

const Header = (props) => {
    const theme = useTheme();
    const { toggleColorMode, mode } = useColorMode();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const scrollToSection = (id) => {
        if (id === '#hero') {
            // Scroll to absolute top for Home
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const element = document.querySelector(id);
            if (element) {
                const navbarHeight = 70; // Account for sticky navbar
                const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                window.scrollTo({ top: elementPosition - navbarHeight, behavior: 'smooth' });
            }
        }
        setMobileOpen(false);
    };

    const drawer = (
        <Box sx={{ width: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                p: 2,
                borderBottom: 1,
                borderColor: 'divider'
            }}>
                <Typography variant="h6" fontWeight={800}>NOORI</Typography>
                <IconButton onClick={handleDrawerToggle}>
                    <CloseIcon />
                </IconButton>
            </Box>
            <List sx={{ flexGrow: 1, pt: 2 }}>
                {navItems.map((item) => (
                    <ListItem key={item.label} disablePadding>
                        <ListItemButton
                            onClick={() => scrollToSection(item.id)}
                            sx={{
                                py: 1.5,
                                px: 3,
                                '&:hover': {
                                    bgcolor: 'action.hover',
                                    color: 'secondary.main'
                                }
                            }}
                        >
                            <ListItemText
                                primary={item.label}
                                primaryTypographyProps={{ fontWeight: 500, fontSize: '1.1rem' }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
            <Divider />
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">
                    {mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </Typography>
                <IconButton onClick={toggleColorMode} color="inherit">
                    {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
            </Box>
        </Box>
    );

    return (
        <>
            <AppBar position="sticky" color="default" sx={{
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(30,30,30,0.95)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                borderBottom: 1,
                borderColor: 'divider',
                zIndex: 1100
            }}>
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 } }}>
                        <Typography
                            variant="h5"
                            noWrap
                            component="a"
                            href="#"
                            sx={{
                                mr: 2,
                                display: 'flex',
                                fontWeight: 800,
                                letterSpacing: '.1rem',
                                color: 'text.primary',
                                textDecoration: 'none',
                                flexGrow: 1,
                                fontSize: { xs: '1.25rem', md: '1.5rem' }
                            }}
                        >
                            NOORI
                        </Typography>

                        {/* Mobile menu button */}
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="end"
                            onClick={handleDrawerToggle}
                            sx={{ display: { md: 'none' } }}
                        >
                            <MenuIcon />
                        </IconButton>

                        {/* Desktop navigation */}
                        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, alignItems: 'center' }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.label}
                                    onClick={() => scrollToSection(item.id)}
                                    sx={{ color: 'text.primary', fontWeight: 500, '&:hover': { color: 'secondary.main' } }}
                                >
                                    {item.label}
                                </Button>
                            ))}
                            <IconButton sx={{ ml: 1 }} onClick={toggleColorMode} color="inherit">
                                {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                            </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile drawer */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': {
                        boxSizing: 'border-box',
                        width: 280,
                        bgcolor: 'background.paper'
                    },
                }}
            >
                {drawer}
            </Drawer>
        </>
    );
};

export default Header;

