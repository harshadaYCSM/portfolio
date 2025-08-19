import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  useTheme,
  Fade,
  Slide,
  Divider,
} from '@mui/material';
import {
  Work as WorkIcon,
  CalendarToday,
  Business,
  Badge,
} from '@mui/icons-material';
import { projectNames, summary } from '../assets/info';
import ProjectItem from './ProjectItem';
import { useTheme as useCustomTheme } from "../context/ThemeContext";

const Work = () => {
  const theme = useTheme();
  const { isDarkMode } = useCustomTheme();

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: isDarkMode
          ? 'linear-gradient(180deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.8) 100%)'
          : 'linear-gradient(180deg, rgba(241, 245, 249, 0.8) 0%, rgba(248, 250, 252, 0.8) 100%)',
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
              Work Experience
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
              My professional journey and the projects that shaped my career
            </Typography>
          </Box>
        </Fade>

        {/* Company Experience Card */}
        <Slide direction="up" in={true} timeout={1000}>
          <Card
            sx={{
              mb: 6,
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
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={3}>
                  <Box textAlign="center">
                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 80,
                        height: 80,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        mb: 2,
                      }}
                    >
                      <WorkIcon sx={{ fontSize: '2rem' }} />
                    </Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.text.primary,
                        mb: 1,
                      }}
                    >
                      Senior Engineer
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                      }}
                    >
                      L&T Technology Services
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: theme.palette.text.secondary,
                      lineHeight: 1.7,
                      fontSize: '1.1rem',
                    }}
                  >
                    {summary}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={3}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <CalendarToday 
                        sx={{ 
                          mr: 2, 
                          color: theme.palette.primary.main,
                          fontSize: '1.2rem' 
                        }} 
                      />
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 600,
                          color: theme.palette.text.primary,
                        }}
                      >
                        01/2018 – 03/2023
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Business 
                        sx={{ 
                          mr: 2, 
                          color: theme.palette.primary.main,
                          fontSize: '1.2rem' 
                        }} 
                      />
                      <Typography
                        variant="body1"
                        sx={{
                          color: theme.palette.text.secondary,
                        }}
                      >
                        Bangalore, India
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Badge 
                        sx={{ 
                          mr: 2, 
                          color: theme.palette.primary.main,
                          fontSize: '1.2rem' 
                        }} 
                      />
                      <Typography
                        variant="body1"
                        sx={{
                          color: theme.palette.text.secondary,
                        }}
                      >
                        5+ Years Experience
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Slide>

        {/* Projects Section */}
        <Fade in={true} timeout={1200}>
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h3"
              component="h3"
              sx={{
                fontWeight: 700,
                textAlign: 'center',
                color: theme.palette.text.primary,
                mb: 2,
              }}
            >
              Key Projects
            </Typography>
            <Divider
              sx={{
                width: 100,
                height: 4,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                mx: 'auto',
                mb: 6,
                borderRadius: 2,
              }}
            />
          </Box>
        </Fade>

        <Grid container spacing={4}>
          {projectNames.map((project, index) => (
            <Grid item xs={12} md={6} lg={4} key={project}>
              <Slide
                direction="up"
                in={true}
                timeout={1400 + index * 200}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Box sx={{ height: '100%' }}>
                  <ProjectItem project={project} index={index} />
                </Box>
              </Slide>
            </Grid>
          ))}
        </Grid>

        {/* Call to Action */}
        <Fade in={true} timeout={2000}>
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
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                mb: 2,
                color: theme.palette.text.primary,
              }}
            >
              Ready for New Challenges
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: theme.palette.text.secondary,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.7,
              }}
            >
              I'm excited to bring my experience in frontend development and 
              Smart TV applications to new projects and teams. Let's build 
              something amazing together!
            </Typography>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Work;
