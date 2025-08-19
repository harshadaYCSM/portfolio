import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  IconButton,
  useTheme,
  Fade,
  Slide,
  Avatar,
  Link,
} from '@mui/material';
import {
  GitHub,
  LinkedIn,
  Work,
  Code,
  Tv,
  PlayArrow,
  School,
  Palette,
  LocationOn,
} from '@mui/icons-material';
import { githubUrl, linkedinUrl } from '../assets/info';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const aboutItems = [
  {
    icon: <Work />,
    title: "Professional Experience",
    description: "5+ years at L&T Technology Services",
    color: "#667eea"
  },
  {
    icon: <Code />,
    title: "Core Technologies",
    description: "JavaScript, HTML5, CSS3, ReactJS",
    color: "#764ba2"
  },
  {
    icon: <Tv />,
    title: "OTT Media Apps",
    description: "Experience in developing streaming applications",
    color: "#f093fb"
  },
  {
    icon: <PlayArrow />,
    title: "Media Players",
    description: "Worked with Shaka, HLS media player libraries",
    color: "#f5576c"
  },
  {
    icon: <School />,
    title: "Currently Learning",
    description: "NodeJS & TypeScript",
    color: "#4facfe"
  },
  {
    icon: <LocationOn />,
    title: "Seeking Opportunities",
    description: "Munich, Germany due to relocation",
    color: "#10b981"
  }
];

const About = () => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();

  const handleSocialClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: isDarkMode
          ? 'linear-gradient(180deg, rgba(15, 23, 42, 1) 0%, rgba(30, 41, 59, 0.9) 100%)'
          : 'linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(248, 250, 252, 0.9) 100%)',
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
              About Me
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6,
                mb: 4,
              }}
            >
              Let me introduce myself.
            </Typography>
          </Box>
        </Fade>

        <Grid container spacing={6} alignItems="center">
          {/* Profile Section */}
          <Grid item xs={12} md={4}>
            <Slide direction="right" in={true} timeout={1000}>
              <Box textAlign="center">
                <Avatar
                  sx={{
                    width: { xs: 200, md: 250 },
                    height: { xs: 200, md: 250 },
                    mx: 'auto',
                    mb: 4,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontSize: '4rem',
                    fontWeight: 700,
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                  }}
                >
                  HC
                </Avatar>

                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    color: theme.palette.text.primary,
                  }}
                >
                  Harshada Chaudhari
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    color: theme.palette.text.secondary,
                    mb: 4,
                  }}
                >
                  Senior Frontend Developer
                </Typography>

                {/* Social Links */}
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                  <IconButton
                    onClick={() => handleSocialClick(githubUrl)}
                    sx={{
                      background: isDarkMode
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.05)',
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${
                        isDarkMode
                          ? 'rgba(255, 255, 255, 0.2)'
                          : 'rgba(0, 0, 0, 0.1)'
                      }`,
                      color: theme.palette.text.primary,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <GitHub />
                  </IconButton>
                  <IconButton
                    onClick={() => handleSocialClick(linkedinUrl)}
                    sx={{
                      background: isDarkMode
                        ? 'rgba(255, 255, 255, 0.1)'
                        : 'rgba(0, 0, 0, 0.05)',
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${
                        isDarkMode
                          ? 'rgba(255, 255, 255, 0.2)'
                          : 'rgba(0, 0, 0, 0.1)'
                      }`,
                      color: theme.palette.text.primary,
                      '&:hover': {
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    <LinkedIn />
                  </IconButton>
                </Box>
              </Box>
            </Slide>
          </Grid>

          {/* About Content */}
          <Grid item xs={12} md={8}>
            <Grid container spacing={3}>
              {aboutItems.map((item, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Slide
                    direction="left"
                    in={true}
                    timeout={1200 + index * 150}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <Card
                      sx={{
                        height: '100%',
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
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            mb: 2,
                          }}
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              backgroundColor: item.color + '20',
                              color: item.color,
                              mr: 2,
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 600,
                              color: theme.palette.text.primary,
                              fontSize: '1rem',
                            }}
                          >
                            {item.title}
                          </Typography>
                        </Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: theme.palette.text.secondary,
                            lineHeight: 1.6,
                          }}
                        >
                          {item.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Slide>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* Fun Fact Section */}
        <Fade in={true} timeout={1800}>
          <Box
            sx={{
              mt: 8,
              p: 4,
              borderRadius: 4,
              background: isDarkMode
                ? 'rgba(30, 41, 59, 0.4)'
                : 'rgba(255, 255, 255, 0.6)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${
                isDarkMode
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(0, 0, 0, 0.05)'
              }`,
              textAlign: 'center',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
              <Palette sx={{ mr: 2, color: theme.palette.primary.main, fontSize: '2rem' }} />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.text.primary,
                }}
              >
                Beyond Code
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '800px',
                mx: 'auto',
                lineHeight: 1.7,
                mb: 2,
              }}
            >
              ⚡ Fun fact: I also love playing guitar, crafting & painting! 😄
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                lineHeight: 1.7,
              }}
            >
              Check out my creative side at{' '}
              <Link
                href="https://colorfulartspace.wordpress.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: theme.palette.primary.main,
                  textDecoration: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                my art blog
              </Link>
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default About;
