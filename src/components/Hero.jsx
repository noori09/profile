import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import DescriptionIcon from '@mui/icons-material/Description';
import EmailIcon from '@mui/icons-material/Email';

const Hero = () => {
    return (
        <Box id="hero" sx={{
            pt: { xs: 10, md: 8 },
            pb: { xs: 6, md: 8 },
            background: (theme) => theme.palette.mode === 'light'
                ? 'linear-gradient(180deg, rgba(250,250,250,1) 0%, rgba(255,255,255,1) 100%)'
                : 'linear-gradient(180deg, #121212 0%, #1e1e1e 100%)'
        }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 2 }} alignItems="center" direction={{ xs: 'column-reverse', md: 'row' }}>
                    <Grid item size={{ xs: 12, md: 7 }}>
                        <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                            <Chip
                                label="Frontend Engineer"
                                color="secondary"
                                variant="outlined"
                                sx={{ fontWeight: 600, mb: 1 }}
                            />
                            <Box sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                                mb: 3,
                                justifyContent: { xs: 'center', md: 'flex-start' },
                                flexWrap: 'wrap'
                            }}>
                                <Typography variant="body1" color="text.secondary" fontWeight={500} sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>
                                    Currently Staff Engineer @
                                </Typography>
                                <img
                                    src="/Nagarro_logo_new.svg.png"
                                    alt="Nagarro"
                                    style={{ height: 24, objectFit: 'contain', filter: 'grayscale(0%)' }}
                                />
                            </Box>

                            <Typography variant="h1" gutterBottom color="primary" sx={{
                                fontSize: { xs: '1.75rem', sm: '2.25rem', md: '3.5rem' },
                                lineHeight: 1.2
                            }}>
                                Building Scalable <br />
                                <Box component="span" sx={{ color: 'secondary.main' }}>Enterprise Frontend Systems</Box>
                            </Typography>
                            <Typography variant="subtitle1" paragraph sx={{
                                mb: { xs: 3, md: 4 },
                                fontSize: { xs: '0.9rem', md: '1.1rem' },
                                lineHeight: 1.6,
                                color: 'text.secondary',
                                px: { xs: 1, md: 0 }
                            }}>
                                Frontend Engineer with 7 years of experience building and scaling production-grade web applications, including greenfield frontend systems developed from scratch. Strong expertise in React, TypeScript, Redux Toolkit (RTK Query), and Material UI/Kendo UI, with a focus on frontend architecture, state management, and API-driven UI design. Experienced in delivering enterprise and client-facing platforms in Agile environments, driving performance optimizations, enforcing code quality standards, and building reliable, maintainable user interfaces for complex business workflows.
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    size="large"
                                    startIcon={<EmailIcon />}
                                    href="#contact"
                                    sx={{
                                        fontSize: { xs: '0.875rem', md: '1rem' },
                                        px: { xs: 2.5, md: 3 },
                                        py: { xs: 1, md: 1.25 }
                                    }}
                                >
                                    Start a Conversation
                                </Button>
                            </Box>

                            <Box sx={{
                                mt: { xs: 4, md: 8 },
                                display: 'flex',
                                gap: { xs: 4, md: 6 },
                                justifyContent: { xs: 'center', md: 'flex-start' }
                            }}>
                                <Box>
                                    <Typography variant="h3" color="primary" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>7</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>Years Experience</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h3" color="primary" sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' } }}>4+</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>Enterprise Projects</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>

                    <Grid item size={{ xs: 12, md: 5 }} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Box sx={{
                            position: 'relative',
                            width: { xs: '60%', sm: '50%', md: '100%' },
                            maxWidth: { xs: 220, sm: 280, md: 400 },
                            aspectRatio: '1/1',
                            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                            overflow: 'hidden',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                            border: '8px solid',
                            borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.1)' : '#ffffff',
                            animation: 'wobble 8s ease-in-out infinite alternate',
                            transition: 'all 0.5s ease-in-out'
                        }}>
                            <img
                                src="/dp.jpeg"
                                alt="Noori"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default Hero;
