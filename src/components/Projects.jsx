import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import LaunchIcon from '@mui/icons-material/Launch';
import CodeIcon from '@mui/icons-material/Code';

const projects = [
    {
        title: "AI Conversational Analytics",
        domain: "Healthcare",
        tech: ["React", "Redux Toolkit", "Material UI", "Module Federation"],
        desc: "A greenfield frontend platform for Novartis. Enables complex, filter-first insight queries by therapy area. Features AI-generated summaries and traceable source references.",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
        title: "Facilities Management Suite",
        domain: "Real Estate",
        tech: ["React", "Kendo UI", "Performance Optimization"],
        desc: "Enterprise-grade facility management system for EFS (UAE). Achieved 40% load time reduction through code splitting, lazy loading, and memoization of complex grids.",
        gradient: "linear-gradient(135deg, #2af598 0%, #009efd 100%)"
    },
    {
        title: "Housing.com Property Portal",
        domain: "Consumer Tech",
        tech: ["React", "SEO", "CLS Optimization"],
        desc: "Optimized the core listing experience for high-traffic journeys. Reduced Content Layout Shift (CLS) by 35% and improved SEO metrics for millions of active users.",
        gradient: "linear-gradient(135deg, #ff0844 0%, #ffb199 100%)"
    },
    {
        title: "Global Banking Dashboard",
        domain: "FinTech",
        tech: ["TypeScript", "Secure Coding", "React"],
        desc: "Secure banking interface for NatWest Group. Implemented rigorous type safety, input validation, and restricted API workflows to meet global financial compliance standards.",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    }
];

const Projects = () => {
    const theme = useTheme();

    return (
        <Box id="projects" sx={{
            py: 12,
            bgcolor: theme.palette.mode === 'dark' ? 'background.default' : 'grey.50',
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
                    Featured Projects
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
                    A selection of high-impact applications delivered for global enterprises.
                </Typography>

                <Grid container rowSpacing={{ xs: 3, md: 1 }} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                    {projects.map((project, index) => (
                        <Grid item size={{ xs: 12, sm: 6 }} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                style={{ height: '100%' }}
                            >
                                <Card sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    borderRadius: { xs: 3, md: 4 },
                                    boxShadow: theme.shadows[4],
                                    transition: 'transform 0.3s, box-shadow 0.3s',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: theme.shadows[10]
                                    },
                                    border: `1px solid ${theme.palette.divider}`
                                }}>
                                    {/* Color Accent Bar */}
                                    <Box sx={{
                                        height: 8,
                                        background: project.gradient
                                    }} />

                                    <CardContent sx={{ pt: { xs: 3, md: 4 }, px: { xs: 2.5, md: 4 }, pb: { xs: 2.5, md: 3 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <Typography variant="overline" sx={{
                                                fontWeight: 700,
                                                color: 'secondary.main',
                                                letterSpacing: 1.5,
                                                fontSize: { xs: '0.7rem', md: '0.75rem' }
                                            }}>
                                                {project.domain}
                                            </Typography>
                                            <CodeIcon color="action" sx={{ fontSize: { xs: 20, md: 24 } }} />
                                        </Box>

                                        <Typography variant="h5" component="h3" gutterBottom fontWeight={700} sx={{ mb: 2, fontSize: { xs: '1.15rem', md: '1.5rem' } }}>
                                            {project.title}
                                        </Typography>

                                        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 3, fontSize: { xs: '0.9rem', md: '1rem' } }}>
                                            {project.desc}
                                        </Typography>

                                        <Box sx={{ mt: 'auto' }}>
                                            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
                                                {project.tech.map(t => (
                                                    <Chip
                                                        key={t}
                                                        label={t}
                                                        size="small"
                                                        sx={{
                                                            bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                                                            color: 'text.primary',
                                                            fontWeight: 500
                                                        }}
                                                    />
                                                ))}
                                            </Stack>
                                        </Box>
                                    </CardContent>

                                </Card>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Projects;
