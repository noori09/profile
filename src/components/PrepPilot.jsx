import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import LaunchIcon from '@mui/icons-material/Launch';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const features = [
    "Personalized Study Plans",
    "Interview Questions",
    "Knowledge Quizzes",
    "Role-Based Targeting"
];

const PrepPilot = () => {
    const theme = useTheme();

    return (
        <Box id="preppilot" sx={{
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
                    My Project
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
                    A passion project built to help others succeed in their career journey.
                </Typography>

                <Box sx={{ maxWidth: 800, mx: 'auto' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <Card sx={{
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
                            {/* Gradient Accent Bar */}
                            <Box sx={{
                                height: 8,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            }} />

                            <CardContent sx={{ pt: { xs: 4, md: 5 }, px: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
                                <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="overline" sx={{
                                        fontWeight: 700,
                                        color: 'secondary.main',
                                        letterSpacing: 1.5,
                                        fontSize: { xs: '0.7rem', md: '0.75rem' }
                                    }}>
                                        Side Project
                                    </Typography>
                                    <AutoAwesomeIcon color="action" sx={{ fontSize: { xs: 20, md: 24 } }} />
                                </Box>

                                <Typography variant="h4" component="h3" gutterBottom fontWeight={700} sx={{ mb: 1, fontSize: { xs: '1.5rem', md: '2rem' } }}>
                                    PrepPilot
                                </Typography>

                                <Typography variant="h6" sx={{ mb: 3, color: 'secondary.main', fontWeight: 600, fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                    AI-Powered Interview Prep
                                </Typography>

                                <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, fontSize: { xs: '0.95rem', md: '1.1rem' }, lineHeight: 1.7 }}>
                                    Generate personalized study plans, practice interview questions, and test your knowledge with quizzes tailored to your target role and experience level.
                                </Typography>

                                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1, mb: 4 }}>
                                    {features.map(feature => (
                                        <Chip
                                            key={feature}
                                            label={feature}
                                            size="small"
                                            sx={{
                                                bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                                                color: 'text.primary',
                                                fontWeight: 500,
                                                '&:hover': {
                                                    backgroundColor: 'secondary.main',
                                                    color: 'white',
                                                }
                                            }}
                                        />
                                    ))}
                                </Stack>

                                <Button
                                    variant="contained"
                                    size="large"
                                    href="https://preppilot.noori.bio/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    endIcon={<LaunchIcon />}
                                    sx={{
                                        bgcolor: 'secondary.main',
                                        color: 'white',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: 2,
                                        textTransform: 'none',
                                        fontSize: { xs: '0.95rem', md: '1rem' },
                                        '&:hover': {
                                            bgcolor: 'secondary.dark',
                                            transform: 'translateY(-2px)',
                                            boxShadow: theme.shadows[4]
                                        },
                                        transition: 'all 0.2s ease-in-out'
                                    }}
                                >
                                    Try PrepPilot
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </Box>
            </Container>
        </Box>
    );
};

export default PrepPilot;
