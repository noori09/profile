import { createTheme } from '@mui/material/styles';

const getDesignTokens = (mode) => ({
    palette: {
        mode,
        ...(mode === 'light'
            ? {
                // Light Mode
                primary: {
                    main: '#263238',
                    light: '#4f5b62',
                    dark: '#000a12',
                    contrastText: '#ffffff',
                },
                secondary: {
                    main: '#00897b',
                    light: '#4ebaaa',
                    dark: '#005b4f',
                    contrastText: '#ffffff',
                },
                background: {
                    default: '#fafafa',
                    paper: '#ffffff',
                },
                text: {
                    primary: '#263238',
                    secondary: '#546e7a',
                },
            }
            : {
                // Dark Mode
                primary: {
                    main: '#eceff1', // Light Blue Grey
                    light: '#ffffff',
                    dark: '#babdbe',
                    contrastText: '#000000',
                },
                secondary: {
                    main: '#26a69a', // Teal 400
                    light: '#64d8cb',
                    dark: '#00766c',
                    contrastText: '#000000',
                },
                background: {
                    default: '#121212',
                    paper: '#1e1e1e',
                },
                text: {
                    primary: '#eceff1',
                    secondary: '#b0bec5',
                },
            }),
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
            fontSize: '3.5rem',
            letterSpacing: '-0.02em',
            '@media (max-width:600px)': {
                fontSize: '2.5rem',
            },
        },
        h2: {
            fontWeight: 700,
            fontSize: '2.25rem',
        },
        h3: {
            fontWeight: 600,
            fontSize: '1.75rem',
        },
        subtitle1: {
            fontSize: '1.1rem',
            lineHeight: 1.6,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
        },
    },
});

export default getDesignTokens;
