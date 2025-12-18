import React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import { ColorModeProvider } from './ColorModeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Skills from './components/Skills';
import PrepPilot from './components/PrepPilot';
import Projects from './components/Projects';
import Contact from './components/Contact';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

function App() {
  return (
    <ColorModeProvider>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default', color: 'text.primary' }}>
        <Header />
        <Box component="main">
          <Hero />
          <Journey />
          <Skills />
          <PrepPilot />
          <Projects />
          <Contact />
        </Box>
        <Box component="footer" sx={{
          py: 3,
          textAlign: 'center',
          backgroundColor: 'background.paper',
          color: 'text.secondary',
          borderTop: 1,
          borderColor: 'divider'
        }}>
          &copy; {new Date().getFullYear()} Noori. All rights reserved.
        </Box>
      </Box>
    </ColorModeProvider>
  );
}

export default App;
