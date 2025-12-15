import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Link from '@mui/material/Link';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';

const Contact = () => {
    return (
        <Box id="contact" sx={{
            py: { xs: 6, md: 10 },
            px: { xs: 2, md: 0 },
            bgcolor: (theme) => theme.palette.mode === 'dark' ? 'background.default' : 'primary.dark',
            color: (theme) => theme.palette.mode === 'dark' ? 'text.primary' : 'white',
            borderTop: 1,
            borderColor: 'divider'
        }}>
            <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, fontSize: { xs: '1.5rem', md: '2.5rem' } }}>
                    Ready to make an impact?
                </Typography>
                <Typography variant="h6" sx={{ mb: { xs: 4, md: 6 }, opacity: 0.8, fontWeight: 400, fontSize: { xs: '0.95rem', md: '1.25rem' } }}>
                    I am currently available for senior engineering roles. Let's discuss how I can contribute to your team.
                </Typography>

                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={3}
                    justifyContent="center"
                    alignItems="center"
                >
                    <Button
                        variant="contained"
                        color="secondary"
                        size="large"
                        startIcon={<EmailIcon />}
                        href="mailto:noorimehta09@gmail.com"
                        sx={{
                            px: { xs: 2.5, md: 4 },
                            py: 1.5,
                            borderRadius: 50,
                            fontSize: { xs: '0.8rem', md: '0.875rem' }
                        }}
                    >
                        noorimehta09@gmail.com
                    </Button>

                    <Button
                        variant="outlined"
                        color="inherit"
                        size="large"
                        startIcon={<LinkedInIcon />}
                        href="https://linkedin.com/in/noori9"
                        target="_blank"
                        sx={{
                            px: { xs: 2.5, md: 4 },
                            py: 1.5,
                            borderRadius: 50,
                            borderColor: (theme) => theme.palette.mode === 'dark' ? 'divider' : 'rgba(255,255,255,0.3)',
                            color: 'inherit',
                            fontSize: { xs: '0.8rem', md: '0.875rem' }
                        }}
                    >
                        LinkedIn Profile
                    </Button>
                </Stack>

            </Container>
        </Box>
    );
};

export default Contact;
