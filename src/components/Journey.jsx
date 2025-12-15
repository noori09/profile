import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import StepContent from '@mui/material/StepContent';
import Avatar from '@mui/material/Avatar';
import { motion } from 'framer-motion';

const companyData = [
    {
        company: "Nagarro",
        location: "Chandigarh, India",
        logo: "/Nagarro_logo_new.svg.png",
        roles: [
            {
                title: "Staff Engineer (React/AI Platform)",
                period: "Apr 2025 – Present",
                client: "Novartis, Switzerland",
                details: "Built an AI-driven conversational analytics platform from scratch using React, Redux Toolkit, and Material UI. Implemented Module Federation and Secure Auth."
            },
            {
                title: "Associate Staff Engineer",
                period: "Nov 2023 – Mar 2025",
                client: "EFS Facilities Management, UAE",
                details: "Led the frontend for an enterprise facilities management system using Kendo UI, achieving 40% performance gain."
            },
            {
                title: "Senior Engineer",
                period: "May 2022 – Oct 2023",
                client: "Housing.com",
                details: "Optimized critical user journeys for a real-estate platform, reducing CLS by 35% and enhancing SEO."
            }
        ]
    },
    {
        company: "Infosys",
        location: "India",
        logo: "/Infosys_logo.svg.png",
        roles: [
            {
                title: "Senior System Engineer",
                period: "Jan 2022 – May 2022",
                client: "NatWest Group",
                details: "Developed secure banking dashboards with TypeScript validation and restricted API workflows."
            },
            {
                title: "System Engineer",
                period: "Sep 2019 – Dec 2021",
                client: "Movement Mortgage, USA",
                details: "Built CRM frontend modules using React and Redux-Saga ensuring seamless data flow."
            }
        ]
    }
];

const Journey = () => {
    return (
        <Box id="journey" sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, md: 0 }, bgcolor: 'background.paper', overflow: 'hidden' }}>
            <Container maxWidth="md">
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
                >
                    Professional Journey
                </Typography>
                <Typography
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    variant="subtitle1"
                    align="center"
                    sx={{ mb: { xs: 4, md: 8 }, color: 'text.secondary', fontSize: { xs: '0.95rem', md: '1.1rem' } }}
                >
                    Building scalable solutions at world-class organizations.
                </Typography>

                <Box sx={{ maxWidth: 800, mx: 'auto', position: 'relative' }}>
                    {companyData.map((company, cIndex) => (
                        <Box key={company.company} sx={{ position: 'relative' }} component={motion.div}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: cIndex * 0.2 }}
                        >


                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, position: 'relative', zIndex: 1 }}>
                                <Avatar
                                    src={company.logo}
                                    alt={company.company}
                                    sx={{
                                        width: { xs: 45, md: 60 },
                                        height: { xs: 45, md: 60 },
                                        mr: 2,
                                        bgcolor: 'white',
                                        p: 0.5,
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        boxShadow: 2
                                    }}
                                    imgProps={{ style: { objectFit: 'contain' } }}
                                />
                                <Box>
                                    <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ fontSize: { xs: '1.25rem', md: '2rem' } }}>
                                        {company.company}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', md: '0.875rem' } }}>
                                        {company.location}
                                    </Typography>
                                </Box>
                            </Box>

                            {/* Roles Stepper */}
                            <Box sx={{ ml: '30px', pl: 3, borderLeft: cIndex !== companyData.length - 1 ? 'none' : 'none' }}>
                                <Stepper orientation="vertical" connector={null} sx={{
                                    '& .MuiStepConnector-line': { borderLeftWidth: 2, ml: 1 }
                                }}>
                                    {company.roles.map((role, rIndex) => (
                                        <Step key={rIndex} active={true} expanded={true}>
                                            <StepLabel
                                                StepIconComponent={() => (
                                                    <Box sx={{
                                                        position: 'relative',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center'
                                                    }}>
                                                        {/* Line connecting to previous step or parent */}
                                                        <Box sx={{
                                                            position: 'absolute',
                                                            top: rIndex === 0 ? -40 : -20, // Connect up
                                                            bottom: '50%',
                                                            left: '50%',
                                                            width: 2,
                                                            bgcolor: 'divider',
                                                            transform: 'translateX(-50%)',
                                                            zIndex: -1
                                                        }} />
                                                        {/* Bullet */}
                                                        <Box sx={{
                                                            width: 14,
                                                            height: 14,
                                                            borderRadius: '50%',
                                                            bgcolor: 'secondary.main',
                                                            border: '2px solid',
                                                            borderColor: 'background.paper',
                                                            zIndex: 1
                                                        }} />
                                                        {/* Line connecting to next step */}
                                                        {rIndex !== company.roles.length - 1 && (
                                                            <Box sx={{
                                                                position: 'absolute',
                                                                top: '50%',
                                                                bottom: -500, // Extend down enough for content
                                                                left: '50%',
                                                                width: 2,
                                                                bgcolor: 'divider',
                                                                transform: 'translateX(-50%)',
                                                                zIndex: -1
                                                            }} />
                                                        )}
                                                        {/* If last role BUT not last company, connect down */}
                                                        {rIndex === company.roles.length - 1 && cIndex !== companyData.length - 1 && (
                                                            <Box sx={{
                                                                position: 'absolute',
                                                                top: '50%',
                                                                bottom: -200,
                                                                left: '50%',
                                                                width: 2,
                                                                bgcolor: 'divider',
                                                                transform: 'translateX(-50%)',
                                                                zIndex: -1
                                                            }} />
                                                        )}
                                                    </Box>
                                                )}
                                                sx={{ p: 0, ml: -1.75, mb: 1 }}
                                            >
                                                <Typography variant="h6" color="text.primary" fontWeight={600} sx={{ lineHeight: 1.2 }}>
                                                    {role.title}
                                                </Typography>
                                                <Typography variant="caption" color="secondary.main" fontWeight={700} sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                    {role.period}
                                                </Typography>
                                            </StepLabel>
                                            <StepContent sx={{ borderLeft: '2px solid', borderColor: 'divider', ml: -1.0, pl: { xs: 2, md: 4 }, mb: 1, pb: 2 }}>
                                                <Card variant="outlined" sx={{ bgcolor: 'action.hover', border: 'none' }}>
                                                    <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
                                                        {role.client && (
                                                            <Typography variant="subtitle2" color="primary.light" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                                <Box component="span" sx={{ width: 6, height: 6, bgcolor: 'primary.light', borderRadius: '50%' }} />
                                                                Client: {role.client}
                                                            </Typography>
                                                        )}
                                                        <Typography variant="body1" color="text.secondary">
                                                            {role.details}
                                                        </Typography>
                                                    </CardContent>
                                                </Card>
                                            </StepContent>
                                        </Step>
                                    ))}
                                </Stepper>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default Journey;
