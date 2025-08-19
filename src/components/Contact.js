import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  useTheme,
  Fade,
  Slide,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Email,
  LocationOn,
  Send,
  GitHub,
  LinkedIn,
  Launch,
} from '@mui/icons-material';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const Contact = () => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [showAlert, setShowAlert] = useState(false);

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    const emailSubject = encodeURIComponent('Contact Form Submission - Portfolio');
    const emailBody = encodeURIComponent(
      `Hello Harshada,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\nBest regards,\n${formData.name}`
    );
    const mailtoLink = `mailto:charsh18@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    window.open(mailtoLink, '_blank');
    
    // Show success message and reset form
    setShowAlert(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Email />,
      title: 'Email',
      value: 'charsh18@gmail.com',
      action: () => window.open('mailto:charsh18@gmail.com'),
    },
    {
      icon: <LocationOn />,
      title: 'Location',
      value: 'Munich, Germany',
      action: null,
    },
    {
      icon: <GitHub />,
      title: 'GitHub',
      value: 'harshadaYCSM',
      action: () => window.open('https://github.com/harshadaYCSM', '_blank'),
    },
    {
      icon: <LinkedIn />,
      title: 'LinkedIn',
      value: 'harshada-chaudhari',
      action: () => window.open('https://www.linkedin.com/in/harshada-chaudhari-3a8220b1/', '_blank'),
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: isDarkMode
          ? 'linear-gradient(180deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)'
          : 'linear-gradient(180deg, rgba(248, 250, 252, 0.9) 0%, rgba(255, 255, 255, 0.9) 100%)',
      }}
    >
      <Container maxWidth="xl">
        <Fade in={true} timeout={800}>
          <Box textAlign="center" sx={{ mb: 8 }}>
            <Typography
              variant="h2"
              component="h2"
              sx={{
                fontWeight: 800,
                mb: 3,
                background: isDarkMode
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Let's Connect
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6,
              }}
            >
              Ready to start a conversation? I'd love to hear from you.
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={6}>
          {/* Contact Info */}
          <Grid item xs={12} lg={5}>
            <Slide direction="right" in={true} timeout={1000}>
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 4,
                    color: theme.palette.text.primary,
                  }}
                >
                  Get in Touch
                </Typography>
                
                <Typography
                  variant="body1"
                  sx={{
                    color: theme.palette.text.secondary,
                    lineHeight: 1.7,
                    mb: 4,
                  }}
                >
                  I'm currently seeking new opportunities in Munich, Germany. 
                  Whether you have a project in mind, want to collaborate, or 
                  just want to say hello, I'd be happy to hear from you!
                </Typography>

                <Grid container spacing={3}>
                  {contactInfo.map((info, index) => (
                    <Grid item xs={12} sm={6} lg={12} key={index}>
                      <Card
                        sx={{
                          borderRadius: 3,
                          background: isDarkMode
                            ? 'rgba(30, 41, 59, 0.6)'
                            : 'rgba(255, 255, 255, 0.8)',
                          backdropFilter: 'blur(20px)',
                          border: `1px solid ${
                            isDarkMode
                              ? 'rgba(255, 255, 255, 0.1)'
                              : 'rgba(0, 0, 0, 0.05)'
                          }`,
                          cursor: info.action ? 'pointer' : 'default',
                          transition: 'all 0.3s ease',
                          '&:hover': info.action ? {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                          } : {},
                        }}
                        onClick={info.action}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 48,
                                height: 48,
                                borderRadius: 2,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                mr: 3,
                              }}
                            >
                              {info.icon}
                            </Box>
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 600,
                                  color: theme.palette.text.primary,
                                  mb: 0.5,
                                }}
                              >
                                {info.title}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: theme.palette.text.secondary,
                                }}
                              >
                                {info.value}
                              </Typography>
                            </Box>
                            {info.action && (
                              <Launch 
                                sx={{ 
                                  color: theme.palette.primary.main,
                                  fontSize: '1.2rem' 
                                }} 
                              />
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Slide>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} lg={7}>
            <Slide direction="left" in={true} timeout={1200}>
              <Card
                sx={{
                  borderRadius: 4,
                  background: isDarkMode
                    ? 'rgba(30, 41, 59, 0.6)'
                    : 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(20px)',
                  border: `1px solid ${
                    isDarkMode
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'rgba(0, 0, 0, 0.05)'
                  }`,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                }}
              >
                <CardContent sx={{ p: 6 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      mb: 4,
                      color: theme.palette.text.primary,
                    }}
                  >
                    Send a Message
                  </Typography>

                  <Box component="form" onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Your Name"
                          variant="outlined"
                          value={formData.name}
                          onChange={handleInputChange('name')}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          type="email"
                          variant="outlined"
                          value={formData.email}
                          onChange={handleInputChange('email')}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Your Message"
                          multiline
                          rows={6}
                          variant="outlined"
                          value={formData.message}
                          onChange={handleInputChange('message')}
                          required
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          startIcon={<Send />}
                          sx={{
                            borderRadius: 3,
                            py: 2,
                            px: 4,
                            fontSize: '1.1rem',
                            fontWeight: 600,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            '&:hover': {
                              background: 'linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)',
                              transform: 'translateY(-2px)',
                              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                            },
                          }}
                        >
                          Send Message
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </CardContent>
              </Card>
            </Slide>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={showAlert}
        autoHideDuration={6000}
        onClose={() => setShowAlert(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setShowAlert(false)}
          severity="success"
          sx={{ width: '100%' }}
        >
          Message sent successfully! Your email client should open shortly.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Contact;
