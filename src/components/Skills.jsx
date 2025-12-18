import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import BrushIcon from '@mui/icons-material/Brush';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import SpeedIcon from '@mui/icons-material/Speed';
import BugReportIcon from '@mui/icons-material/BugReport';
import SecurityIcon from '@mui/icons-material/Security';
import GroupsIcon from '@mui/icons-material/Groups';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';

const skillsData = [
    {
        category: "Frontend Engineering",
        icon: <CodeIcon />,
        skills: ["ReactJS", "NextJS","TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Vite"]
    },
    {
        category: "State Management & Data",
        icon: <StorageIcon />,
        skills: ["Redux", "Redux Toolkit", "RTK Query", "Context API", "Zustand"]
    },
    {
        category: "UI & Design Systems",
        icon: <BrushIcon />,
        skills: ["Material UI (MUI)", "Kendo UI", "Styled Components", "Reusable Component Libraries"]
    },
    {
        category: "Architecture & Build",
        icon: <ArchitectureIcon />,
        skills: ["Module Federation", "Frontend Architecture Design", "Micro-frontend Patterns"]
    },
    {
        category: "Performance & UX",
        icon: <SpeedIcon />,
        skills: ["Code Splitting", "Lazy Loading", "Memoization"]
    },
    {
        category: "Testing & Quality",
        icon: <BugReportIcon />,
        skills: ["Vitest","Jest", "React Testing Library", "SonarQube", "Code Quality Gates"]
    },
    {
        category: "Security & Auth",
        icon: <SecurityIcon />,
        skills: ["AWS Cognito", "SSO Integration", "Secure Frontend Practices"]
    },
    {
        category: "Collaboration",
        icon: <GroupsIcon />,
        skills: ["Agile/Scrum", "Technical Mentoring", "Code Reviews", "Cross-functional Collaboration"]
    },
    {
        category: "Tools",
        icon: <IntegrationInstructionsIcon />,
        skills: ["n8n","Meta Graph API","Google Gemini AI","Git", "JIRA", "Confluence", "Postman", "Figma"]
    }
];

const Skills = () => {
    const theme = useTheme();

    return (
        <Box id="skills" sx={{
            py: { xs: 6, md: 12 },
            px: { xs: 2, md: 0 },
            bgcolor: theme.palette.mode === 'dark' ? 'background.paper' : 'background.default',
            transition: 'background-color 0.3s'
        }}>
            <Container maxWidth="lg">
                <Typography
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    variant="h2"
                    align="center"
                    gutterBottom
                    color="primary"
                    fontWeight={800}
                >
                    Skills
                </Typography>
                <Typography
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    variant="subtitle1"
                    align="center"
                    sx={{ mb: 8, maxWidth: 700, mx: 'auto', color: 'text.secondary' }}
                >
                    A comprehensive toolkit for building scalable, high-performance web applications.
                </Typography>

                <Stack spacing={3} sx={{ maxWidth: 1000, mx: 'auto' }}>
                    {skillsData.map((group, index) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 2, md: 3 },
                                    display: 'flex',
                                    alignItems: 'center',
                                    flexDirection: { xs: 'column', md: 'row' },
                                    gap: { xs: 1.5, md: 4 },
                                    borderRadius: { xs: 3, md: 4 },
                                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'white',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    transition: 'all 0.3s ease-in-out',
                                    '&:hover': {
                                        transform: { xs: 'none', md: 'translateX(8px)' },
                                        boxShadow: { xs: 'none', md: theme.shadows[4] },
                                        borderColor: 'secondary.main'
                                    }
                                }}
                            >
                                {/* Category Header - Left Side */}
                                <Box sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 2,
                                    minWidth: { md: 250 },
                                    width: { xs: '100%', md: 'auto' }
                                }}>
                                    <Box sx={{
                                        p: 1.5,
                                        borderRadius: 2,
                                        bgcolor: 'action.hover',
                                        color: 'secondary.main',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {group.icon}
                                    </Box>
                                    <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ fontSize: { xs: '0.95rem', md: '1.25rem' } }}>
                                        {group.category}
                                    </Typography>
                                </Box>

                                {/* Skills Chips - Right Side (Horizontal Stack) */}
                                <Box sx={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: 1.5,
                                    flexGrow: 1,
                                    width: { xs: '100%', md: 'auto' }
                                }}>
                                    {group.skills.map(skill => (
                                        <Chip
                                            key={skill}
                                            label={skill}
                                            sx={{
                                                fontWeight: 500,
                                                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                                                color: 'text.primary',
                                                border: '1px solid transparent',
                                                '&:hover': {
                                                    backgroundColor: 'secondary.main',
                                                    color: 'white',
                                                }
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Paper>
                        </motion.div>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
};

export default Skills;
